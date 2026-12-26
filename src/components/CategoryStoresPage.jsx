import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, MapPin, Store } from 'lucide-react';
import { marketplaceApi } from '../api/marketplace';
import { locationService } from '../services/locationService';

/**
 * Stores under one homepage category (Food, Pharmacy, Local Market, Supermarket).
 * Anyone can see the list when the server allows it; opening a store needs sign-in,
 * which App handles through onOpenStore.
 */
export const CATEGORY_STORE_TYPES = {
  food: { title: 'Food', plural: 'restaurants and bukas', types: ['restaurant', 'food', 'buka', 'eatery', 'kitchen'] },
  pharmacy: { title: 'Pharmacy', plural: 'pharmacies', types: ['pharmacy', 'chemist', 'drugstore'] },
  'market-run': { title: 'Local Market', plural: 'market stores', types: ['market', 'local_market'], comingSoon: true },
  groceries: { title: 'Supermarket', plural: 'supermarkets', types: ['grocery', 'groceries', 'supermarket', 'provision', 'mart'] },
};

// Whole-word match, so a "supermarket" is not counted as a local "market"
export const matchesType = (vendor, types) => {
  const t = String(vendor.vendorType || vendor.category || '').toLowerCase().trim();
  const words = t.split(/[^a-z]+/).filter(Boolean);
  return types.some((k) => t === k || words.includes(k));
};

export default function CategoryStoresPage({ groupId, currentUser, currentLocation, onBack, onOpenStore, onOpenAuth, onOpenLocationModal }) {
  const cat = CATEGORY_STORE_TYPES[groupId] || CATEGORY_STORE_TYPES.food;
  const [state, setState] = useState({ loading: true, vendors: [], blocked: false });

  useEffect(() => {
    let alive = true;
    setState({ loading: true, vendors: [], blocked: false });
    marketplaceApi.getVendors()
      .then((list) => { if (alive) setState({ loading: false, vendors: list, blocked: false }); })
      .catch(() => { if (alive) setState({ loading: false, vendors: [], blocked: true }); });
    return () => { alive = false; };
  }, [groupId, currentUser]);

  const stores = useMemo(() => {
    return state.vendors
      .filter((v) => matchesType(v, cat.types))
      .map((v) => {
        const hasCoords = currentLocation?.lat != null && v.lat != null && v.lng != null;
        const distance = hasCoords
          ? locationService.getDistanceKm(currentLocation.lat, currentLocation.lng, Number(v.lat), Number(v.lng))
          : null;
        return { ...v, distance };
      })
      .sort((a, b) => (b.isOpen - a.isOpen) || ((a.distance ?? Infinity) - (b.distance ?? Infinity)));
  }, [state.vendors, cat, currentLocation]);

  const box = { background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px', textAlign: 'center', color: '#475569', fontSize: '14px', lineHeight: 1.6 };
  const primaryBtn = { marginTop: '14px', background: '#FF6B00', color: '#FFF', border: 'none', borderRadius: '10px', padding: '11px 20px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit' };

  return (
    <div style={{ width: '100%', minHeight: '70vh', background: '#F8FAFC' }}>
      <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '28px 24px 60px' }}>
        <button
          type="button"
          onClick={onBack}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', padding: 0, color: '#334155', fontWeight: '600', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          <ArrowLeft size={16} /> Back
        </button>

        <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: '800', color: '#0F172A', margin: '14px 0 4px' }}>
          {cat.title} stores near you
        </h1>
        <button
          type="button"
          onClick={onOpenLocationModal}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', padding: 0, color: '#64748B', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit', marginBottom: '24px' }}
        >
          <MapPin size={14} /> {currentLocation?.name && currentLocation.id !== 'loc-default' ? `Near ${currentLocation.shortName || currentLocation.name}` : 'Set your area to see the closest stores'}
        </button>

        {state.loading && <div style={box}>Loading {cat.plural}...</div>}

        {!state.loading && state.blocked && !cat.comingSoon && (
          <div style={box}>
            <Store size={28} color="#94A3B8" />
            <p style={{ margin: '10px 0 0' }}>Sign in or create an account to see {cat.plural} near you.</p>
            {!currentUser && (
              <button type="button" style={primaryBtn} onClick={() => onOpenAuth('register', `Sign in or create an account to see ${cat.plural} near you.`)}>
                Sign in or sign up
              </button>
            )}
          </div>
        )}

        {!state.loading && (cat.comingSoon || !state.blocked) && stores.length === 0 && (
          <div style={box}>
            <Store size={28} color="#94A3B8" />
            <p style={{ margin: '10px 0 0' }}>
              {cat.comingSoon
                ? 'Local market shopping is coming soon.'
                : `There are no ${cat.plural} on Gada in your area yet.`}
            </p>
          </div>
        )}

        {!state.loading && stores.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '18px' }}>
            {stores.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onOpenStore(v)}
                style={{ textAlign: 'left', background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden', cursor: 'pointer', padding: 0, fontFamily: 'inherit', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ position: 'relative', height: '120px', width: '100%', background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)' }}>
                  {v.banner && (
                    <img src={v.banner} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  )}
                  <span style={{ position: 'absolute', top: '10px', right: '10px', background: v.isOpen ? '#DCFCE7' : '#F1F5F9', color: v.isOpen ? '#166534' : '#475569', fontSize: '11px', fontWeight: '700', padding: '3px 8px', borderRadius: '6px' }}>
                    {v.isOpen ? 'Open' : 'Closed'}
                  </span>
                </div>
                <div style={{ padding: '14px 16px 16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  {v.logo
                    ? <img src={v.logo} alt="" style={{ width: '42px', height: '42px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0, border: '1px solid #E2E8F0' }} />
                    : <span style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#FF6B00', color: '#FFF', fontWeight: '800', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{(v.name || '?').charAt(0).toUpperCase()}</span>}
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: '15px', fontWeight: '800', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.name}</span>
                    <span style={{ display: 'block', fontSize: '12.5px', color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {[v.distance != null ? `${v.distance.toFixed(1)} km away` : null, v.address].filter(Boolean).join(' · ') || v.category}
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

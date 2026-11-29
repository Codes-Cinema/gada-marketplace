import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  X, ArrowLeft, Truck, PackageSearch, Send, MapPin, Package, Wallet, CheckCircle2,
  Loader2, AlertCircle, Search, ChevronRight, Clock, Phone, History, XCircle, Lock,
} from 'lucide-react';
import { logisticsApi } from '../api/logistics';
import { walletApi } from '../api/wallet';
import { useAuth } from '../context/AuthContext';
import { placesEnabled, createSessionToken, fetchPlaceSuggestions, resolvePlace } from '../services/googlePlaces';

const BRAND = '#FF6B00';
const BLUE = '#0B4FD8';
const DEFAULT_CATEGORIES = ['documents', 'food', 'electronics', 'clothing', 'other'];
const DEFAULT_SIZES = ['small', 'medium', 'large'];
const HISTORY_FILTERS = [['all', 'All'], ['active', 'Active'], ['completed', 'Completed'], ['cancelled', 'Cancelled']];

const naira = (n) =>
  `₦${Number(n || 0).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const titleCase = (s = '') => String(s).replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
const formatDate = (d) => (d ? new Date(d).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' }) : '');
const statusColor = (s = '') => (/deliver|complete/i.test(s) ? '#16A34A' : /cancel|fail/i.test(s) ? '#DC2626' : BLUE);

const section = { background: '#FFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18, marginBottom: 14 };
const sectionHead = { margin: '0 0 14px', fontSize: 14, fontWeight: 800, color: '#0F172A', display: 'flex', gap: 8, alignItems: 'center' };
const label = { display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 };
const input = {
  width: '100%', padding: '11px 12px', borderRadius: 10, border: '1px solid #CBD5E1',
  fontSize: 14, boxSizing: 'border-box', fontFamily: 'inherit', background: '#FFF',
};
const grid2 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 };

const primaryButton = (disabled) => ({
  width: '100%', padding: 14, borderRadius: 16, border: 'none',
  background: disabled ? '#94A3B8' : `linear-gradient(135deg, ${BRAND} 0%, #FF8533 100%)`,
  color: '#FFF', fontWeight: 800, fontSize: 15, cursor: disabled ? 'not-allowed' : 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'inherit',
  boxShadow: disabled ? 'none' : '0 8px 20px rgba(255, 107, 0, 0.3)',
});

const ghostButton = {
  padding: '10px 14px', borderRadius: 12, border: '1px solid #CBD5E1', background: '#FFF',
  fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6,
};

const IconBadge = ({ bg, color, children }) => (
  <div style={{ width: 38, height: 38, borderRadius: 12, background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    {children}
  </div>
);

const ErrorBanner = ({ message }) => message ? (
  <div role="alert" style={{ display: 'flex', gap: 8, alignItems: 'flex-start', background: '#FEF2F2', color: '#B91C1C', borderRadius: 12, padding: '12px 14px', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} /><span>{message}</span>
  </div>
) : null;

/** Address input with Google Places autocomplete (falls back to the logistics address search). */
function AddressField({ title, value, onChange, onSelect }) {
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [open, setOpen] = useState(false);
  const tokenRef = useRef(null);

  useEffect(() => {
    const q = value.trim();
    if (q.length < 3 || !open) { setResults([]); return undefined; }
    let cancelled = false;
    setSearching(true);
    const timer = setTimeout(async () => {
      try {
        let list;
        if (placesEnabled()) {
          if (!tokenRef.current) tokenRef.current = await createSessionToken();
          list = (await fetchPlaceSuggestions(q, tokenRef.current)).slice(0, 6).map((s) => ({ ...s, source: 'google' }));
        } else {
          list = (await logisticsApi.searchAddresses(q)).slice(0, 6).map((a) => ({ ...a, source: 'backend' }));
        }
        if (!cancelled) setResults(list);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 250);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [value, open]);

  const choose = async (r) => {
    setOpen(false);
    if (r.source === 'google') {
      try {
        const place = await resolvePlace(r.prediction);
        tokenRef.current = null; // selection ends the billing session
        onChange(place.label);
        onSelect(place);
      } catch {
        onChange(r.label);
        onSelect(null);
      }
    } else {
      onChange(r.label);
      onSelect(r);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <span style={label}>{title}</span>
      <div style={{ position: 'relative' }}>
        <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
        <input
          style={{ ...input, paddingLeft: 36 }}
          placeholder="Start typing an address"
          autoComplete="off"
          value={value}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => { onChange(e.target.value); onSelect(null); setOpen(true); }}
        />
      </div>
      {open && (searching || results.length > 0) && (
        <div style={{ position: 'absolute', zIndex: 5, left: 0, right: 0, top: '100%', marginTop: 4, background: '#FFF', border: '1px solid #E2E8F0', borderRadius: 12, boxShadow: '0 12px 24px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          {searching && <div style={{ padding: 12, fontSize: 13, color: '#64748B' }}>Searching…</div>}
          {results.map((r, i) => (
            <button
              key={`${r.label}-${i}`}
              type="button"
              onMouseDown={() => choose(r)}
              style={{ display: 'flex', gap: 8, alignItems: 'flex-start', width: '100%', padding: '10px 12px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 13, color: '#0F172A', fontFamily: 'inherit' }}
            >
              <MapPin size={14} color={BRAND} style={{ marginTop: 2, flexShrink: 0 }} />
              <span>{r.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Two main cards plus a link to history. */
function HomeView({ signedIn, onBook, onTrack, onHistory, onSignIn }) {
  const cardBase = {
    flex: 1, minWidth: 240, borderRadius: 20, padding: 22, border: 'none', color: '#FFF',
    textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column',
    justifyContent: 'space-between', minHeight: 190, boxShadow: '0 10px 24px rgba(0,0,0,0.12)',
  };
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
        <button type="button" onClick={onBook} style={{ ...cardBase, background: `linear-gradient(135deg, ${BLUE} 0%, #1D4ED8 100%)` }}>
          <div>
            <IconBadge bg="rgba(255,255,255,0.18)" color="#FFF"><Send size={20} /></IconBadge>
            <div style={{ fontSize: 20, fontWeight: 900, marginTop: 14 }}>Book a delivery</div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 6, lineHeight: 1.5 }}>Send a package anywhere in your city. Compare vehicle prices instantly.</div>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, marginTop: 16 }}>Start booking <ChevronRight size={16} /></span>
        </button>

        <button type="button" onClick={onTrack} style={{ ...cardBase, background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' }}>
          <div>
            <IconBadge bg="rgba(255,255,255,0.12)" color="#FFF"><PackageSearch size={20} /></IconBadge>
            <div style={{ fontSize: 20, fontWeight: 900, marginTop: 14 }}>Track a delivery</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 6, lineHeight: 1.5 }}>Enter a tracking number to see where your package is.</div>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, marginTop: 16 }}>Track now <ChevronRight size={16} /></span>
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18, fontSize: 13, color: '#64748B' }}>
        {signedIn ? (
          <button type="button" onClick={onHistory} style={{ background: 'none', border: 'none', color: BLUE, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
            <History size={16} /> View delivery history
          </button>
        ) : (
          <span>
            <button type="button" onClick={onSignIn} style={{ background: 'none', border: 'none', color: BRAND, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' }}>Sign in</button>
            {' '}to book deliveries and see your history.
          </span>
        )}
      </div>
    </div>
  );
}

/** Tracking result card, used by tracking lookup and history detail. */
function TrackResult({ result }) {
  return (
    <section style={section}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 12, color: '#64748B', fontWeight: 700 }}>Status</div>
          <div style={{ fontSize: 17, fontWeight: 900, color: statusColor(result.status) }}>{titleCase(result.status)}</div>
        </div>
        {result.trackingNumber && <span style={{ fontSize: 12, fontWeight: 700, background: '#F1F5F9', padding: '6px 10px', borderRadius: 10 }}>{result.trackingNumber}</span>}
      </div>
      {(result.rider || result.eta) && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13, color: '#475569', marginBottom: 14 }}>
          {result.rider && <span>Rider: <strong>{result.rider}</strong></span>}
          {result.riderPhone && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Phone size={13} /> {result.riderPhone}</span>}
          {result.eta && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> ETA {result.eta}</span>}
        </div>
      )}
      {result.events.length > 0 && (
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, borderLeft: '2px solid #E2E8F0', marginLeft: 6 }}>
          {result.events.map((ev, i) => (
            <li key={i} style={{ position: 'relative', paddingLeft: 16, paddingBottom: 12, fontSize: 13, color: '#0F172A' }}>
              <span style={{ position: 'absolute', left: -6, top: 4, width: 10, height: 10, borderRadius: '50%', background: i === 0 ? BRAND : '#CBD5E1' }} />
              <div style={{ fontWeight: 700 }}>{titleCase(ev.label)}</div>
              {ev.time && <div style={{ fontSize: 12, color: '#64748B' }}>{formatDate(ev.time)}</div>}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/** Lookup by tracking or order number. */
function TrackView({ onHistory, signedIn }) {
  const [number, setNumber] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const lookup = async (e) => {
    e.preventDefault();
    const n = number.trim();
    if (!n) return;
    setBusy(true);
    setError('');
    setResult(null);
    try {
      setResult(await logisticsApi.trackPackage(n));
    } catch (err) {
      setError(err.message || 'We could not find that delivery.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <section style={section}>
        <h3 style={sectionHead}><PackageSearch size={18} color={BRAND} /> Tracking number</h3>
        <form onSubmit={lookup} style={{ display: 'flex', gap: 8 }}>
          <input style={{ ...input, flex: 1 }} placeholder="e.g. GDL-240318-7731" value={number} onChange={(e) => setNumber(e.target.value)} />
          <button
            type="submit"
            disabled={busy || !number.trim()}
            style={{ padding: '0 20px', borderRadius: 12, border: 'none', background: busy || !number.trim() ? '#94A3B8' : BLUE, color: '#FFF', fontWeight: 800, fontSize: 14, cursor: busy || !number.trim() ? 'not-allowed' : 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            {busy && <Loader2 size={16} className="animate-spin" />}
            Track
          </button>
        </form>
        <p style={{ fontSize: 12, color: '#64748B', margin: '8px 0 0' }}>Enter a tracking number or an order number.</p>
      </section>

      <ErrorBanner message={error} />
      {result && <TrackResult result={result} />}

      {signedIn && (
        <button type="button" onClick={onHistory} style={{ ...ghostButton, width: '100%', justifyContent: 'center', padding: 13 }}>
          <History size={16} /> View all my deliveries
        </button>
      )}
    </div>
  );
}

/** Paginated delivery history with status filters, detail and cancellation. */
function HistoryView({ signedIn, onBook }) {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailBusy, setDetailBusy] = useState(false);

  const load = useCallback(async (nextPage, reset) => {
    setLoading(true);
    setError('');
    try {
      const res = await logisticsApi.listOrders({ status: filter, page: nextPage });
      setItems((prev) => (reset ? res.items : [...prev, ...res.items]));
      setHasMore(res.hasMore);
      setPage(nextPage);
    } catch (err) {
      setError(err.message || 'Could not load your deliveries.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    if (signedIn) load(1, true);
  }, [signedIn, load]);

  const openDetail = async (order) => {
    setSelected(order);
    setDetail(null);
    setError('');
    setDetailBusy(true);
    try {
      setDetail(await logisticsApi.trackOrder(order.id));
    } catch (err) {
      setError(err.message || 'We could not load this delivery.');
    } finally {
      setDetailBusy(false);
    }
  };

  const cancel = async () => {
    if (!selected || !window.confirm('Cancel this delivery?')) return;
    setDetailBusy(true);
    setError('');
    try {
      await logisticsApi.cancelOrder(selected.id);
      setSelected(null);
      setDetail(null);
      load(1, true);
    } catch (err) {
      setError(err.message || 'We could not cancel this delivery.');
    } finally {
      setDetailBusy(false);
    }
  };

  if (!signedIn) {
    return <p style={{ fontSize: 14, color: '#64748B', textAlign: 'center', padding: 24 }}>Sign in to see your delivery history.</p>;
  }

  if (selected) {
    const order = selected;
    return (
      <div>
        <button type="button" onClick={() => { setSelected(null); setDetail(null); setError(''); }} style={{ ...ghostButton, marginBottom: 14 }}>
          <ArrowLeft size={16} /> All deliveries
        </button>
        <ErrorBanner message={error} />
        {detailBusy && !detail && (
          <div style={{ ...section, textAlign: 'center' }}><Loader2 size={22} className="animate-spin" color={BRAND} /></div>
        )}
        {detail && <TrackResult result={detail} />}
        {!detail && !detailBusy && (
          <section style={section}>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{order.trackingNumber || `Delivery #${order.id}`}</div>
            <div style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>{titleCase(order.status)} · {formatDate(order.createdAt)}</div>
          </section>
        )}
        {order.cancellable && (
          <button type="button" onClick={cancel} disabled={detailBusy} style={{ ...ghostButton, width: '100%', justifyContent: 'center', padding: 13, color: '#B91C1C', borderColor: '#FECACA' }}>
            <XCircle size={16} /> Cancel this delivery
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {HISTORY_FILTERS.map(([value, text]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            style={{ padding: '7px 14px', borderRadius: 999, border: filter === value ? `1.5px solid ${BRAND}` : '1px solid #CBD5E1', background: filter === value ? '#FFF4EC' : '#FFF', color: filter === value ? BRAND : '#334155', fontWeight: 800, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {text}
          </button>
        ))}
      </div>

      <ErrorBanner message={error} />

      {loading && items.length === 0 && (
        <div style={{ ...section, textAlign: 'center' }}><Loader2 size={22} className="animate-spin" color={BRAND} /></div>
      )}

      {!loading && items.length === 0 && !error && (
        <div style={{ ...section, textAlign: 'center', padding: 30 }}>
          <Truck size={36} color="#CBD5E1" style={{ margin: '0 auto 10px' }} />
          <div style={{ fontWeight: 800, color: '#0F172A' }}>No deliveries here yet</div>
          <p style={{ fontSize: 13, color: '#64748B', margin: '6px 0 14px' }}>Your bookings will appear in this list.</p>
          <button type="button" onClick={onBook} style={{ ...ghostButton, margin: '0 auto' }}><Send size={14} /> Book a delivery</button>
        </div>
      )}

      {items.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => openDetail(o)}
          style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 14, border: '1px solid #E2E8F0', background: '#FFF', marginBottom: 10, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}
        >
          <span style={{ minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: 14, fontWeight: 800, color: '#0F172A' }}>{o.trackingNumber || o.orderNumber || `Delivery #${o.id}`}</span>
            <span style={{ display: 'block', fontSize: 12, color: '#64748B', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {o.dropoff ? `To ${o.dropoff}` : formatDate(o.createdAt)}
            </span>
          </span>
          <span style={{ textAlign: 'right', flexShrink: 0 }}>
            <span style={{ display: 'block', fontSize: 12, fontWeight: 800, color: statusColor(o.status) }}>{titleCase(o.status)}</span>
            {o.price > 0 && <span style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#0F172A', marginTop: 2 }}>{naira(o.price)}</span>}
          </span>
        </button>
      ))}

      {hasMore && (
        <button type="button" onClick={() => load(page + 1, false)} disabled={loading} style={{ ...ghostButton, width: '100%', justifyContent: 'center', padding: 13 }}>
          {loading && <Loader2 size={14} className="animate-spin" />}
          {loading ? 'Loading…' : 'Load more'}
        </button>
      )}
    </div>
  );
}

/** Booking flow: route, package, vehicle quote, payment, confirm. */
function BookView({ onBooked, onOpenAuth }) {
  const { currentUser } = useAuth();
  const [pickup, setPickup] = useState({ text: '', latitude: null, longitude: null, contactName: '', contactPhone: '' });
  const [dropoff, setDropoff] = useState({ text: '', latitude: null, longitude: null, receiverName: '', receiverPhone: '', notes: '' });
  const [pkg, setPkg] = useState({ name: '', category: 'other', size: 'small', weightKg: '', description: '' });
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [sizes, setSizes] = useState(DEFAULT_SIZES);
  const [vehicleNames, setVehicleNames] = useState({});
  const [quotes, setQuotes] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [balance, setBalance] = useState(null);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState('');

  const weight = Number(pkg.weightKg);
  const routeReady = pickup.latitude != null && dropoff.latitude != null && weight > 0;
  const chosen = quotes.find((q) => q.vehicleType === selectedVehicle) || null;
  const walletCovers = !!chosen && balance !== null && balance >= chosen.price;

  useEffect(() => {
    logisticsApi.getOptions().then((opt) => {
      const cats = (opt.categories || opt.package_categories || []).map((c) => (typeof c === 'string' ? c : c.value ?? c.name)).filter(Boolean);
      const szs = (opt.sizes || opt.package_sizes || []).map((s) => (typeof s === 'string' ? s : s.value ?? s.name)).filter(Boolean);
      if (cats.length) setCategories(cats);
      if (szs.length) setSizes(szs);
    }).catch(() => {});
    logisticsApi.getVehicles().then((list) => {
      setVehicleNames(Object.fromEntries(list.map((v) => [v.type, v.name])));
    }).catch(() => {});
    if (currentUser) walletApi.getBalance().then(setBalance).catch(() => setBalance(0));
  }, [currentUser]);

  // A changed route or weight invalidates the previous quote.
  useEffect(() => {
    setQuotes([]);
    setSelectedVehicle(null);
  }, [pickup.latitude, pickup.longitude, dropoff.latitude, dropoff.longitude, pkg.weightKg]);

  const handleGetQuote = async () => {
    setError('');
    setBusy('quote');
    try {
      const list = await logisticsApi.getQuote({
        pickup: { latitude: pickup.latitude, longitude: pickup.longitude },
        dropoff: { latitude: dropoff.latitude, longitude: dropoff.longitude },
        weightKg: weight,
      });
      if (!list.length) throw new Error('No vehicles are available for this route right now.');
      setQuotes(list);
      setSelectedVehicle(list[0].vehicleType);
    } catch (err) {
      setError(err.message || 'We could not get a quote. Please try again.');
    } finally {
      setBusy(null);
    }
  };

  const handleBook = async () => {
    setError('');
    if (!currentUser) { onOpenAuth?.('register', 'Sign in to book a delivery.'); return; }
    if (!pickup.contactName.trim() || !pickup.contactPhone.trim()) return setError('Enter the pickup contact name and phone.');
    if (!dropoff.receiverName.trim() || !dropoff.receiverPhone.trim()) return setError('Enter the receiver name and phone.');
    if (!pkg.name.trim()) return setError('Describe the package.');
    if (!chosen) return setError('Get a quote and choose a vehicle first.');
    if (!walletCovers) return setError(`Your wallet balance is too low for ${naira(chosen.price)}. Top up your wallet to continue.`);

    setBusy('order');
    try {
      const res = await logisticsApi.createOrder({
        package: {
          name: pkg.name.trim(),
          category: pkg.category,
          description: pkg.description.trim() || undefined,
          size: pkg.size,
          weight_kg: weight,
        },
        pickup: {
          address: pickup.text,
          latitude: pickup.latitude,
          longitude: pickup.longitude,
          contact_name: pickup.contactName.trim(),
          contact_phone: pickup.contactPhone.trim(),
        },
        dropoff: {
          address: dropoff.text,
          latitude: dropoff.latitude,
          longitude: dropoff.longitude,
          receiver_name: dropoff.receiverName.trim(),
          receiver_phone: dropoff.receiverPhone.trim(),
          notes: dropoff.notes.trim() || undefined,
        },
        vehicle_type: chosen.vehicleType,
        payment_method: 'wallet',
        schedule_type: 'immediate',
      });
      onBooked({
        orderNumber: res.order_number ?? res.order_id ?? res.id ?? '',
        trackingNumber: res.tracking_number ?? '',
        price: chosen.price,
      });
    } catch (err) {
      setError(err.message || 'We could not book this delivery. Please try again.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <ErrorBanner message={error} />

      <section style={section}>
        <h3 style={sectionHead}><MapPin size={18} color={BRAND} /> Pickup and drop-off</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <AddressField
            title="Pickup address"
            value={pickup.text}
            onChange={(text) => setPickup((p) => ({ ...p, text }))}
            onSelect={(a) => setPickup((p) => ({ ...p, latitude: a?.latitude ?? null, longitude: a?.longitude ?? null }))}
          />
          <div style={grid2}>
            <div><span style={label}>Pickup contact name</span><input style={input} value={pickup.contactName} onChange={(e) => setPickup((p) => ({ ...p, contactName: e.target.value }))} /></div>
            <div><span style={label}>Pickup contact phone</span><input style={input} inputMode="tel" value={pickup.contactPhone} onChange={(e) => setPickup((p) => ({ ...p, contactPhone: e.target.value }))} /></div>
          </div>
          <AddressField
            title="Drop-off address"
            value={dropoff.text}
            onChange={(text) => setDropoff((d) => ({ ...d, text }))}
            onSelect={(a) => setDropoff((d) => ({ ...d, latitude: a?.latitude ?? null, longitude: a?.longitude ?? null }))}
          />
          <div style={grid2}>
            <div><span style={label}>Receiver name</span><input style={input} value={dropoff.receiverName} onChange={(e) => setDropoff((d) => ({ ...d, receiverName: e.target.value }))} /></div>
            <div><span style={label}>Receiver phone</span><input style={input} inputMode="tel" value={dropoff.receiverPhone} onChange={(e) => setDropoff((d) => ({ ...d, receiverPhone: e.target.value }))} /></div>
          </div>
          <div><span style={label}>Drop-off notes (optional)</span><input style={input} maxLength={250} placeholder="e.g. call on arrival, ground floor" value={dropoff.notes} onChange={(e) => setDropoff((d) => ({ ...d, notes: e.target.value }))} /></div>
        </div>
      </section>

      <section style={section}>
        <h3 style={sectionHead}><Package size={18} color={BRAND} /> Package</h3>
        <div style={grid2}>
          <div><span style={label}>Package name</span><input style={input} placeholder="e.g. Birthday gift" value={pkg.name} onChange={(e) => setPkg((p) => ({ ...p, name: e.target.value }))} /></div>
          <div><span style={label}>Weight (kg)</span><input style={input} inputMode="decimal" value={pkg.weightKg} onChange={(e) => setPkg((p) => ({ ...p, weightKg: e.target.value.replace(/[^0-9.]/g, '') }))} /></div>
          <div>
            <span style={label}>Category</span>
            <select style={input} value={pkg.category} onChange={(e) => setPkg((p) => ({ ...p, category: e.target.value }))}>
              {categories.map((c) => <option key={c} value={c}>{titleCase(c)}</option>)}
            </select>
          </div>
          <div>
            <span style={label}>Size</span>
            <select style={input} value={pkg.size} onChange={(e) => setPkg((p) => ({ ...p, size: e.target.value }))}>
              {sizes.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <span style={label}>Description (optional)</span>
          <input style={input} maxLength={250} placeholder="e.g. wrapped gift box, handle with care" value={pkg.description} onChange={(e) => setPkg((p) => ({ ...p, description: e.target.value }))} />
        </div>
        <button
          type="button"
          onClick={handleGetQuote}
          disabled={!routeReady || busy !== null}
          style={{ ...primaryButton(!routeReady || busy !== null), marginTop: 16, background: !routeReady ? '#CBD5E1' : BLUE, boxShadow: 'none', fontSize: 14, padding: 13 }}
        >
          {busy === 'quote' && <Loader2 size={16} className="animate-spin" />}
          <span>{busy === 'quote' ? 'Getting prices…' : 'See delivery prices'}</span>
        </button>
      </section>

      {quotes.length > 0 && (
        <section style={section}>
          <h3 style={sectionHead}><Truck size={18} color={BRAND} /> Choose a vehicle</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {quotes.map((q) => {
              const isSelected = selectedVehicle === q.vehicleType;
              return (
                <button
                  key={q.vehicleType}
                  type="button"
                  onClick={() => setSelectedVehicle(q.vehicleType)}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 14, border: isSelected ? `2px solid ${BRAND}` : '1px solid #E2E8F0', background: isSelected ? '#FFF8F4' : '#FFF', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}
                >
                  <span>
                    <span style={{ display: 'block', fontWeight: 800, fontSize: 14, color: '#0F172A' }}>{q.label || vehicleNames[q.vehicleType] || titleCase(q.vehicleType)}</span>
                    {q.etaMinutes && <span style={{ display: 'block', fontSize: 12, color: '#64748B' }}>About {q.etaMinutes} min pickup</span>}
                  </span>
                  <strong style={{ fontSize: 15, color: '#0F172A' }}>{naira(q.price)}</strong>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {chosen && (
        <section style={section}>
          <h3 style={sectionHead}><Wallet size={18} color={BRAND} /> Payment</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}><span style={{ color: '#64748B' }}>Delivery fee</span><strong>{naira(chosen.price)}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 16 }}>
            <span style={{ color: '#64748B' }}>Gada wallet</span>
            <span style={{ fontWeight: 700, color: walletCovers ? '#16A34A' : '#DC2626' }}>
              {balance === null ? 'Loading…' : `${naira(balance)}${walletCovers ? '' : ' · insufficient'}`}
            </span>
          </div>
          <button type="button" onClick={handleBook} disabled={busy !== null || !walletCovers} style={primaryButton(busy !== null || !walletCovers)}>
            {busy === 'order' ? <Loader2 size={18} className="animate-spin" /> : <Wallet size={16} />}
            <span>{busy === 'order' ? 'Booking delivery…' : `Pay ${naira(chosen.price)} and book`}</span>
          </button>
        </section>
      )}
    </div>
  );
}

const Row = ({ k, v }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, gap: 12 }}>
    <span style={{ color: '#64748B' }}>{k}</span>
    <strong style={{ textAlign: 'right' }}>{v}</strong>
  </div>
);

/** Shown in place of a signed-out booking form. Sign-in opens above this popup, and the form appears once signed in. */
function SignInGate({ sessionExpired, sessionError, onSignIn, onRegister, onRetry }) {
  const heading = sessionError
    ? "We couldn't verify your session"
    : sessionExpired
      ? 'Your session has ended'
      : 'Sign in to book a delivery';
  const text = sessionError
    ? 'Check your connection and try again.'
    : sessionExpired
      ? 'For your security, please sign in again to continue booking.'
      : 'Bookings are paid from your Gada wallet and saved to your delivery history, so you need an account first.';
  return (
    <section style={{ ...section, textAlign: 'center', padding: 30 }}>
      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#FFF4EC', color: BRAND, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
        <Lock size={24} />
      </div>
      <h3 style={{ margin: '0 0 6px', color: '#0F172A' }}>{heading}</h3>
      <p style={{ fontSize: 13, color: '#64748B', margin: '0 auto 20px', lineHeight: 1.5, maxWidth: 380 }}>{text}</p>
      {sessionError ? (
        <button type="button" onClick={onRetry} style={{ ...primaryButton(false), padding: 13, boxShadow: 'none' }}>Try again</button>
      ) : (
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" onClick={onRegister} style={{ ...ghostButton, flex: 1, justifyContent: 'center', padding: 13 }}>Create account</button>
          <button type="button" onClick={onSignIn} style={{ ...primaryButton(false), flex: 1, padding: 13, boxShadow: 'none' }}>Sign in</button>
        </div>
      )}
    </section>
  );
}

const TITLES = {
  home: ['Logistics', 'Send packages and follow their journey.'],
  book: ['Book a delivery', 'Door-to-door delivery with live tracking.'],
  track: ['Track a delivery', 'See where your package is right now.'],
  history: ['Delivery history', 'Your bookings and their status.'],
  booked: ['Delivery booked', 'Your rider will be assigned shortly.'],
};

/** Popup shell matching the checkout modal. `initialView` lets other buttons open a specific page. */
export default function LogisticsModal({ isOpen, onClose, onOpenAuth, initialView = 'home' }) {
  const { currentUser, isLoading, sessionExpired, sessionError, retrySession } = useAuth();
  const [view, setView] = useState('home');
  const [booked, setBooked] = useState(null);

  useEffect(() => {
    if (isOpen) { setView(initialView); setBooked(null); }
  }, [isOpen, initialView]);

  if (!isOpen) return null;

  const [title, subtitle] = TITLES[view];
  const signedIn = !!currentUser;
  const signIn = () => onOpenAuth?.('register', 'Sign in to continue.');

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1200 }}>
      <div
        className="modal-card logistics-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logistics-title"
        style={{ maxWidth: 620, width: '94%', borderRadius: 24, padding: 0, overflow: 'hidden', maxHeight: '92vh', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', background: '#F8FAFC' }}
      >
        <div style={{ padding: '18px 22px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, background: '#FFF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            {view !== 'home' && (
              <button type="button" onClick={() => setView('home')} aria-label="Back" style={{ width: 34, height: 34, borderRadius: '50%', background: '#F1F5F9', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                <ArrowLeft size={18} />
              </button>
            )}
            <IconBadge bg="#FFF4EC" color={BRAND}>{view === 'booked' ? <CheckCircle2 size={20} color="#16A34A" /> : <Truck size={20} />}</IconBadge>
            <div style={{ minWidth: 0 }}>
              <h2 id="logistics-title" style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', margin: 0 }}>{title}</h2>
              <p style={{ fontSize: 12, color: '#64748B', margin: 0 }}>{subtitle}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" style={{ width: 32, height: 32, borderRadius: '50%', background: '#F1F5F9', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: 22 }}>
          {view === 'home' && (
            <HomeView
              signedIn={signedIn}
              onBook={() => setView('book')}
              onTrack={() => setView('track')}
              onHistory={() => setView('history')}
              onSignIn={signIn}
            />
          )}
          {view === 'book' && (isLoading ? (
            <div style={{ ...section, textAlign: 'center', padding: 30 }}><Loader2 size={24} className="animate-spin" color={BRAND} /></div>
          ) : signedIn ? (
            <BookView onOpenAuth={onOpenAuth} onBooked={(details) => { setBooked(details); setView('booked'); }} />
          ) : (
            <SignInGate
              sessionExpired={sessionExpired}
              sessionError={sessionError}
              onSignIn={() => onOpenAuth?.('login', 'Sign in to book a delivery.')}
              onRegister={() => onOpenAuth?.('register', 'Create an account to book a delivery.')}
              onRetry={retrySession}
            />
          ))}
          {view === 'track' && <TrackView signedIn={signedIn} onHistory={() => setView('history')} />}
          {view === 'history' && <HistoryView signedIn={signedIn} onBook={() => setView('book')} />}
          {view === 'booked' && booked && (
            <div style={{ ...section, textAlign: 'center', padding: 30 }}>
              <CheckCircle2 size={52} color="#16A34A" style={{ margin: '0 auto 10px' }} />
              <h3 style={{ margin: '0 0 6px', color: '#0F172A' }}>Payment received</h3>
              <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 16, textAlign: 'left', fontSize: 14, marginTop: 16 }}>
                {booked.orderNumber && <Row k="Order" v={booked.orderNumber} />}
                {booked.trackingNumber && <Row k="Tracking number" v={booked.trackingNumber} />}
                <Row k="Paid" v={naira(booked.price)} />
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                <button type="button" onClick={() => setView('history')} style={{ ...ghostButton, flex: 1, justifyContent: 'center', padding: 13 }}>View history</button>
                <button type="button" onClick={onClose} style={{ flex: 1, ...primaryButton(false), padding: 13, boxShadow: 'none' }}>Done</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

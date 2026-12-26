import React, { useEffect, useRef, useState } from 'react';
import { X, MapPin, Navigation, Compass, CheckCircle2, Search, ExternalLink, ShieldCheck } from 'lucide-react';
import { locationService } from '../services/locationService';
import { placesEnabled, createSessionToken, fetchPlaceSuggestions, resolvePlace } from '../services/googlePlaces';

export default function LocationModal({
  isOpen,
  onClose,
  currentLocation,
  onSelectLocation,
  savedAddresses = [],
  defaultAddressId = null,
  onSetDefaultAddress
}) {
  const [searchFilter, setSearchFilter] = useState('');
  const [isDetectingGPS, setIsDetectingGPS] = useState(false);
  const [gpsError, setGpsError] = useState('');
  const [activeCoords, setActiveCoords] = useState({
    lat: currentLocation?.lat || 6.5244,
    lng: currentLocation?.lng || 3.3792
  });

  // Address search: Google suggestions, limited to Nigeria.
  const canSearch = placesEnabled();
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const tokenRef = useRef(null);
  useEffect(() => {
    const q = searchFilter.trim();
    if (!canSearch || q.length < 3) { setResults([]); return; }
    let cancelled = false;
    setSearching(true);
    const t = setTimeout(async () => {
      try {
        if (!tokenRef.current) tokenRef.current = await createSessionToken();
        const list = (await fetchPlaceSuggestions(q, tokenRef.current)).slice(0, 6);
        if (!cancelled) setResults(list);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 300);
    return () => { cancelled = true; clearTimeout(t); };
  }, [searchFilter, canSearch]);

  if (!isOpen) return null;

  const handlePickResult = async (r) => {
    try {
      const place = await resolvePlace(r.prediction);
      tokenRef.current = null; // selection ends the billing session
      setSearchFilter('');
      setResults([]);
      handlePickLocation({
        id: `place-${place.latitude.toFixed(5)}-${place.longitude.toFixed(5)}`,
        name: place.label,
        shortName: place.label.split(',')[0],
        area: '',
        description: place.label,
        lat: place.latitude,
        lng: place.longitude,
        isGPS: false,
      });
    } catch {
      setGpsError('We could not open that address. Please try another.');
    }
  };


  const handleDetectGPS = async () => {
    setIsDetectingGPS(true);
    setGpsError('');

    try {
      const detected = await locationService.detectGPSLocation();
      setActiveCoords({ lat: detected.lat, lng: detected.lng });
      onSelectLocation(detected, `Accurate location detected via GPS: ${detected.name}`);
      onClose();
    } catch (err) {
      setGpsError(err.message || 'Please allow location permission in your browser to detect your coordinates.');
    } finally {
      setIsDetectingGPS(false);
    }
  };

  const handlePickLocation = (loc) => {
    locationService.setCurrentLocation(loc);
    setActiveCoords({ lat: loc.lat, lng: loc.lng });
    onSelectLocation(loc, `Location set to ${loc.name}! Items re-sorted by distance.`);
    onClose();
  };

  const googleMapUrl = locationService.getGoogleMapEmbedUrl(activeCoords.lat, activeCoords.lng, 15);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '560px',
          width: '95%',
          borderRadius: '24px',
          padding: '0',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0B4FD8 0%, #1D4ED8 100%)',
            padding: '22px 26px',
            color: '#FFF',
            position: 'relative'
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '18px',
              right: '18px',
              background: 'rgba(255,255,255,0.15)',
              color: '#FFF',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Compass size={20} color="#FFA000" />
            <span style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#FFA000' }}>
              Precision Location Services
            </span>
          </div>

          <h3 style={{ fontSize: '20px', fontWeight: '800' }}>Accurate Delivery Location</h3>
          <p style={{ fontSize: '13px', color: '#BFDBFE', marginTop: '2px' }}>
            We use your real-time GPS coordinates to match items and merchants in your exact area.
          </p>

          {/* GPS Button */}
          <button
            onClick={handleDetectGPS}
            disabled={isDetectingGPS}
            style={{
              marginTop: '14px',
              width: '100%',
              background: '#FFF',
              color: '#0B4FD8',
              padding: '12px 18px',
              borderRadius: '12px',
              fontWeight: '800',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.15)'
            }}
          >
            <Navigation size={16} color="#0B4FD8" />
            <span>{isDetectingGPS ? 'Pinpointing your exact location...' : '🎯 Auto-Detect My Location'}</span>
          </button>
        </div>

        {/* Live Google Map Preview */}
        <div style={{ position: 'relative', height: '170px', background: '#E2E8F0', borderBottom: '1px solid #CBD5E1' }}>
          <iframe
            title="Location preview"
            src={googleMapUrl}
            width="100%"
            height="100%"
            style={{ border: 'none', filter: 'contrast(1.02)' }}
            loading="lazy"
          />
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '12px',
              background: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(6px)',
              color: '#FFF',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '11px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <MapPin size={12} color="#FFA000" />
            <span>Map Pin: {activeCoords.lat.toFixed(4)}°N, {activeCoords.lng.toFixed(4)}°E</span>
          </div>
        </div>

        {/* Search bar */}
        <div style={{ padding: '16px 22px 10px', background: '#F8FAFC', display: canSearch || gpsError ? 'block' : 'none' }}>
          {gpsError && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#B91C1C', padding: '8px 12px', borderRadius: '10px', fontSize: '12px', marginBottom: '10px' }}>
              ⚠️ {gpsError}
            </div>
          )}

          <div style={{ position: 'relative', display: canSearch ? 'block' : 'none' }}>
            <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by area, street or landmark (e.g. Festac, Lekki, Ikeja)"
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px 10px 38px',
                borderRadius: '12px',
                border: '1px solid #CBD5E1',
                fontSize: '13px',
                background: '#FFF'
              }}
            />
          </div>
        </div>

        {/* Location List */}
        <div style={{ padding: '8px 22px 20px', maxHeight: '250px', overflowY: 'auto' }}>
          {searchFilter.trim().length >= 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
              {searching && results.length === 0 && <span style={{ fontSize: '13px', color: '#64748B' }}>Searching…</span>}
              {!searching && results.length === 0 && <span style={{ fontSize: '13px', color: '#64748B' }}>No matching addresses.</span>}
              {results.map((r) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => handlePickResult(r)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#FFF', cursor: 'pointer', textAlign: 'left', fontSize: '13px', color: '#0F172A', fontFamily: 'inherit' }}
                >
                  <MapPin size={15} color="#FF6B00" style={{ flexShrink: 0 }} />
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
          )}
          {savedAddresses.length > 0 && (
            <>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                Your Delivery Addresses
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                {savedAddresses.map(a => (
                  <div key={a.id} style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      onClick={() => a.hasCoords && handlePickLocation(a.location)}
                      style={{ flex: 1, minWidth: 0, cursor: a.hasCoords ? 'pointer' : 'not-allowed', opacity: a.hasCoords ? 1 : 0.6 }}
                    >
                      <div style={{ fontSize: '13px', fontWeight: '800', color: '#0F172A' }}>
                        {a.label}
                        {a.id === defaultAddressId && <span style={{ marginLeft: '6px', fontSize: '10px', background: '#DCFCE7', color: '#15803D', borderRadius: '6px', padding: '2px 6px' }}>Default</span>}
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748B' }}>{a.address}{!a.hasCoords && ' (no map pin)'}</div>
                    </div>
                    {a.id !== defaultAddressId && (
                      <button
                        onClick={() => onSetDefaultAddress?.(a.id)}
                        style={{ background: 'none', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '6px 10px', fontSize: '12px', fontWeight: '700', color: '#0B4FD8', cursor: 'pointer' }}
                      >
                        Set default
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

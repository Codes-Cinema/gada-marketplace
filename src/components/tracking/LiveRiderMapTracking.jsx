import React from 'react';
import { Bike, Store, ExternalLink, MapPin } from 'lucide-react';
import { locationService } from '../../services/locationService';

// Real coordinates only: rider position from the order timeline, store position
// from the vendor. Nothing is simulated.
const toCoord = (v) => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export function LiveRiderMapTracking({
  riderLat,
  riderLng,
  riderName,
  storeName,
  storeLat,
  storeLng,
  updatedAt,
}) {
  const rLat = toCoord(riderLat);
  const rLng = toCoord(riderLng);
  const sLat = toCoord(storeLat);
  const sLng = toCoord(storeLng);

  const hasRider = rLat !== null && rLng !== null;
  const hasStore = sLat !== null && sLng !== null;

  if (!hasRider && !hasStore) {
    return (
      <div style={{ background: '#FFF', borderRadius: '24px', padding: '24px', border: '1px solid #E2E8F0', color: '#64748B', fontSize: '13px' }}>
        Map will appear once the rider shares their location.
      </div>
    );
  }

  const center = hasRider ? { lat: rLat, lng: rLng } : { lat: sLat, lng: sLng };
  const embedUrl = locationService.getGoogleMapEmbedUrl(center.lat, center.lng, 15);
  const openUrl = `https://www.google.com/maps?q=${center.lat},${center.lng}`;

  return (
    <div style={{ background: '#FFF', borderRadius: '24px', padding: '20px', border: '1px solid #E2E8F0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', gap: '14px', fontSize: '12px', color: '#475569', flexWrap: 'wrap' }}>
          {hasRider && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Bike size={14} color="#FF6B00" /> {riderName || 'Rider'}
            </span>
          )}
          {hasStore && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Store size={14} color="#0B4FD8" /> {storeName || 'Store'}
            </span>
          )}
        </div>
        {updatedAt && (
          <span style={{ fontSize: '11px', color: '#94A3B8' }}>
            Updated {updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        )}
      </div>
      <iframe
        title="Rider location"
        src={embedUrl}
        style={{ width: '100%', height: '320px', border: 0, borderRadius: '16px' }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={openUrl}
        target="_blank"
        rel="noreferrer"
        style={{ marginTop: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: '#0B4FD8', textDecoration: 'none' }}
      >
        <MapPin size={14} /> Open in Google Maps <ExternalLink size={12} />
      </a>
    </div>
  );
}

export default LiveRiderMapTracking;

import React from 'react';
import { CheckCircle, MapPin, Bike } from 'lucide-react';
import { naira } from '../../api/marketplace';

// Shown once when the server reports the order as completed. Only real order
// values are displayed. Feedback is not offered because the marketplace has no
// rating endpoint.
export function OrderDeliveredModal({
  isOpen,
  onClose,
  orderNumber,
  riderName,
  destinationAddress,
  totalAmount,
  onReturnHome,
}) {
  if (!isOpen) return null;

  const done = () => {
    onClose?.();
    onReturnHome?.();
  };

  return (
    <div style={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="order-delivered-title" onClick={done}>
      <div style={styles.card} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div style={styles.iconCircle}>
            <CheckCircle color="#059669" size={32} />
          </div>
          <h2 id="order-delivered-title" style={styles.title}>Order delivered</h2>
          {orderNumber && <p style={styles.subtitle}>Order #{orderNumber}</p>}
        </div>

        <div style={styles.details}>
          {riderName && (
            <div style={styles.row}>
              <Bike size={16} color="#FF6B00" style={{ flexShrink: 0 }} />
              <span>Delivered by <strong>{riderName}</strong></span>
            </div>
          )}
          {destinationAddress && (
            <div style={{ ...styles.row, alignItems: 'flex-start' }}>
              <MapPin size={16} color="#FF6B00" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{destinationAddress}</span>
            </div>
          )}
          {totalAmount != null && (
            <div style={styles.totalRow}>
              <span style={{ color: '#64748B' }}>Total paid</span>
              <strong style={{ color: '#0F172A' }}>{naira(totalAmount)}</strong>
            </div>
          )}
        </div>

        <button type="button" onClick={done} style={styles.button} autoFocus>
          Done
        </button>
      </div>
    </div>
  );
}

// Inline styles: this project does not include Tailwind, so utility classes would not apply.
const styles = {
  overlay: {
    position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(15, 23, 42, 0.7)', padding: 16,
  },
  card: {
    width: '100%', maxWidth: 420, background: '#FFFFFF', borderRadius: 24, padding: 24,
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
  },
  header: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' },
  iconCircle: {
    width: 64, height: 64, borderRadius: '50%', background: '#D1FAE5',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  title: { marginTop: 16, fontSize: 20, fontWeight: 800, color: '#0F172A' },
  subtitle: { marginTop: 4, fontSize: 14, color: '#64748B' },
  details: { marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, color: '#334155' },
  row: { display: 'flex', alignItems: 'center', gap: 12 },
  totalRow: {
    display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E2E8F0', paddingTop: 12, marginTop: 4,
  },
  button: {
    marginTop: 24, width: '100%', padding: '12px 0', borderRadius: 16, border: 'none',
    background: '#FF6B00', color: '#FFFFFF', fontWeight: 700, fontSize: 15, cursor: 'pointer',
  },
};

export default OrderDeliveredModal;

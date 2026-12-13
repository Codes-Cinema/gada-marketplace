import React from 'react';
import { Truck } from 'lucide-react';

/** Floating quick-book button, shown on every page like a support chat bubble. */
export default function QuickBookButton({ onClick, hidden }) {
  if (hidden) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Book a delivery"
      style={{
        position: 'fixed',
        right: 20,
        bottom: 20,
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '12px 18px 12px 14px',
        borderRadius: 999,
        border: 'none',
        background: 'linear-gradient(135deg, #0B4FD8 0%, #1D4ED8 100%)',
        color: '#FFF',
        fontWeight: 800,
        fontSize: 14,
        fontFamily: 'inherit',
        cursor: 'pointer',
        boxShadow: '0 10px 24px rgba(11, 79, 216, 0.35)',
      }}
    >
      <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Truck size={16} />
      </span>
      Book
    </button>
  );
}

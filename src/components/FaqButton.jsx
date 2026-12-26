import React from 'react';
import { HelpCircle } from 'lucide-react';

/** Floating FAQ button, shown on every page like a support chat bubble. */
export default function FaqButton({ onClick, hidden }) {
  if (hidden) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Frequently asked questions"
      className="gada-faq-btn"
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
        background: '#0F172A',
        color: '#FFF',
        fontWeight: 800,
        fontSize: 14,
        fontFamily: 'inherit',
        cursor: 'pointer',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.25)',
      }}
    >
      <span className="gada-faq-icon" style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <HelpCircle size={16} />
      </span>
      FAQ
    </button>
  );
}

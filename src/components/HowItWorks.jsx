import React from 'react';
import { COMPANY } from '../data/legalDocuments';

// Replaces the placeholder testimonials on the landing page. Every step here
// describes how the service actually works. Put real customer, vendor or rider
// reviews back (src/components/testimonials) once there are some to show.
const STEPS = [
  {
    n: '1',
    title: 'Pick a store',
    text: 'Set your address and see the restaurants, pharmacies and supermarkets that deliver to you.',
  },
  {
    n: '2',
    title: 'Order and pay',
    text: 'Add items to your cart and pay from your Gada wallet or with your card. You see the delivery fee before you pay.',
  },
  {
    n: '3',
    title: 'Track your rider',
    text: 'Follow your order on the map until it gets to you, then give the rider your handover PIN.',
  },
];

export default function HowItWorks({ onOpenFaq }) {
  return (
    <section style={{ width: '100%', background: '#FFFFFF', borderTop: '1px solid #E2E8F0', padding: '48px 0 56px' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontWeight: '800', color: '#0F172A', margin: '0 0 24px' }}>
          How it works
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px' }}>
          {STEPS.map((s) => (
            <div key={s.n} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span
                style={{
                  flexShrink: 0,
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#FFF4EC',
                  color: '#FF6B00',
                  fontWeight: '800',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.n}
              </span>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A', margin: '4px 0 6px' }}>{s.title}</h3>
                <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.55, margin: 0 }}>{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '14px', color: '#475569', margin: '32px 0 0', lineHeight: 1.6 }}>
          Questions?{' '}
          {onOpenFaq && (
            <>
              <button
                type="button"
                onClick={onOpenFaq}
                style={{ background: 'none', border: 'none', padding: 0, color: '#0B4FD8', fontWeight: '700', fontSize: '14px', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px', fontFamily: 'inherit' }}
              >
                Read the FAQ
              </button>
              {', '}
            </>
          )}
          email <a href={`mailto:${COMPANY.email}`} style={{ color: '#0B4FD8', fontWeight: '700' }}>{COMPANY.email}</a> or WhatsApp{' '}
          <a href="https://wa.me/2349072688238" target="_blank" rel="noopener noreferrer" style={{ color: '#0B4FD8', fontWeight: '700' }}>0907 268 8238</a>.
        </p>
      </div>
    </section>
  );
}

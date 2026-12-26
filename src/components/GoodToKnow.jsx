import React from 'react';
import { Wallet, Receipt, Clock, RotateCcw, Smartphone } from 'lucide-react';
import { COMPANY } from '../data/legalDocuments';
import { GADA_APPS, GADA_APP_LIST } from '../data/gadaApps';

// Plain facts a visitor wants before signing up. Keep every line true to how
// the service works (see the Terms in src/data/legalDocuments.js).
const FACTS = [
  {
    icon: Wallet,
    title: 'Paying',
    text: 'Pay from your Gada wallet or with your debit card. Card payments go through Paystack, so we never see your full card number.',
  },
  {
    icon: Receipt,
    title: 'Prices and delivery fees',
    text: 'Each store sets its own prices. You see the delivery fee and the total before you pay.',
  },
  {
    icon: Clock,
    title: 'Delivery time',
    text: "We show an estimated arrival time based on how long the store takes to prepare your order and how far it is from you.",
  },
  {
    icon: RotateCcw,
    title: 'If something goes wrong',
    text: 'Contact us with your order number. We check with the store and rider, and approved refunds go into your Gada wallet.',
  },
];


const storeButton = {
  display: 'inline-block',
  background: '#0F172A',
  color: '#FFFFFF',
  borderRadius: '10px',
  padding: '10px 16px',
  fontSize: '14px',
  fontWeight: '700',
  textDecoration: 'none',
};

export default function GoodToKnow({ onOpenFaq }) {
  return (
    <section style={{ width: '100%', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', padding: '48px 0 56px' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontWeight: '800', color: '#0F172A', margin: '0 0 24px' }}>
          Good to know
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '28px 32px' }}>
          {FACTS.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon size={20} color="#FF6B00" />
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A', margin: '10px 0 6px' }}>{title}</h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.55, margin: 0 }}>{text}</p>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '14px', color: '#475569', margin: '28px 0 0', lineHeight: 1.6 }}>
          More questions?{' '}
          {onOpenFaq && (
            <>
              <button
                type="button"
                onClick={onOpenFaq}
                style={{ background: 'none', border: 'none', padding: 0, color: '#0B4FD8', fontWeight: '700', fontSize: '14px', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px', fontFamily: 'inherit' }}
              >
                Read the FAQ
              </button>
              {' '}or{' '}
            </>
          )}
          email <a href={`mailto:${COMPANY.email}`} style={{ color: '#0B4FD8', fontWeight: '700' }}>{COMPANY.email}</a>, or call or WhatsApp{' '}
          <a href="https://wa.me/2349072688238" target="_blank" rel="noopener noreferrer" style={{ color: '#0B4FD8', fontWeight: '700' }}>0907 268 8238</a>.
        </p>

        {/* The three Gada apps */}
        <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontWeight: '800', color: '#0F172A', margin: '44px 0 6px' }}>
          Gada on your phone
        </h2>
        <p style={{ fontSize: '14px', color: '#64748B', margin: '0 0 20px' }}>
          All three apps are on Google Play and the App Store.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {GADA_APP_LIST.map((app) => {
            const isRide = app === GADA_APPS.ride;
            return (
              <div
                key={app.name}
                style={{
                  background: '#FFFFFF',
                  border: isRide ? '2px solid #059669' : '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Smartphone size={20} color={isRide ? '#059669' : '#FF6B00'} />
                  <span style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>{app.name}</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: isRide ? '#059669' : '#475569', marginBottom: '4px' }}>{app.for}</div>
                <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, margin: '0 0 16px', flex: 1 }}>
                  {isRide ? <strong style={{ color: '#0F172A' }}>{app.text}</strong> : app.text}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <a href={app.android} target="_blank" rel="noopener noreferrer" style={storeButton}>Google Play</a>
                  <a href={app.ios} target="_blank" rel="noopener noreferrer" style={storeButton}>App Store</a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

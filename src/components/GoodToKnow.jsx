import React from 'react';
import { Wallet, Receipt, Clock, RotateCcw, Smartphone } from 'lucide-react';
import { COMPANY } from '../data/legalDocuments';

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

const CUSTOMER_APP = {
  android: 'https://play.google.com/store/apps/details?id=com.gadaclient',
  ios: 'https://apps.apple.com/ng/app/gada-marketplace/id6578457399',
};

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

        <div
          style={{
            marginTop: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '20px 24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 280px' }}>
            <Smartphone size={24} color="#FF6B00" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A' }}>Prefer your phone?</div>
              <div style={{ fontSize: '14px', color: '#64748B' }}>Get the Gada Marketplace app for Android or iPhone.</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href={CUSTOMER_APP.android} target="_blank" rel="noopener noreferrer" style={storeButton}>Google Play</a>
            <a href={CUSTOMER_APP.ios} target="_blank" rel="noopener noreferrer" style={storeButton}>App Store</a>
          </div>
        </div>
      </div>
    </section>
  );
}

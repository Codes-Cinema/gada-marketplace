import React, { useEffect, useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { COMPANY } from '../data/legalDocuments';

// Answers must match how the service actually works. Nigerian English, no em dashes.
const FAQS = [
  {
    q: 'What can I order on Gada?',
    a: 'Food from restaurants and bukas, medicines and everyday health items from pharmacies, and provisions from supermarkets near you. You can also book a rider to deliver a package. Market Run (shopping at the local market for you) is coming soon.',
  },
  {
    q: 'How do I create an account?',
    a: 'Tap Sign In, then create an account with your phone number. We send you a code by SMS to confirm it, then you add your name, email address and a password.',
  },
  {
    q: 'How do I pay?',
    a: 'Orders are paid from your Gada wallet. You can add money to your wallet, or pay at checkout, with a debit card. Card payments are handled securely by Paystack.',
  },
  {
    q: 'How much is delivery?',
    a: 'The delivery fee depends on the store and how far it is from your address. You always see the delivery fee and the total before you pay.',
  },
  {
    q: 'How long will my order take?',
    a: "When you order, we show an estimated arrival time based on how long the store takes to prepare your items and the distance to your address. Traffic and weather can sometimes cause delays.",
  },
  {
    q: 'How do I track my order?',
    a: 'Open My Orders and select the order. You can follow its progress and see your rider on the map. When the rider arrives, give them the handover PIN shown on your order.',
  },
  {
    q: 'Can I cancel an order?',
    a: 'You can ask to cancel from My Orders before the order is delivered. Once the store has started preparing it, a cancellation may not be possible or may not be refunded in full.',
  },
  {
    q: 'Something is missing or wrong with my order. What do I do?',
    a: `Contact us as soon as possible with your order number, and send photos if you can. We will check with the store and rider and get back to you. Approved refunds are paid into your Gada wallet.`,
  },
  {
    q: 'How do I send a package?',
    a: 'Tap "Book a rider" on the home page. Enter the pickup and drop-off addresses and contacts, describe the package, then choose a vehicle from the prices shown. The fee is paid from your Gada wallet, and you can track the delivery with its tracking number.',
  },
  {
    q: 'How can I sell on Gada?',
    a: 'Tap "Register as a Vendor" near the bottom of the page and sign up on the Gada business page.',
  },
  {
    q: 'How do I become a rider or an agent?',
    a: 'You can only register as a rider or an agent in the Gada Ride app. There is no rider or agent sign-up on this website. Download Gada Ride from Google Play or the App Store, create your account and complete your verification in the app.',
  },
  {
    q: 'Does Gada have mobile apps?',
    a: 'Yes, three, all on Google Play and the App Store: Gada Marketplace for customers, Gada Ride for riders and agents, and Gada Vendor for stores. You will find the links at the bottom of this page.',
  },
];

export default function FaqModal({ isOpen, onClose }) {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    if (isOpen) setOpen(0);
  }, [isOpen]);
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 2600 }}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '720px', width: '95%', maxHeight: '85vh', borderRadius: '20px', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid #E2E8F0' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: 0 }}>Frequently asked questions</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{ background: '#F1F5F9', border: 'none', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#334155' }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', padding: '8px 24px 20px' }}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} style={{ borderBottom: '1px solid #F1F5F9' }}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '16px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}
                >
                  <span style={{ fontSize: '15px', fontWeight: '700', color: '#0F172A' }}>{f.q}</span>
                  <ChevronDown size={18} color="#64748B" style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                </button>
                {isOpen && (
                  <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6, margin: '0 0 16px' }}>{f.a}</p>
                )}
              </div>
            );
          })}

          <div style={{ marginTop: '20px', padding: '16px', background: '#F8FAFC', borderRadius: '12px', fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>
            <strong style={{ color: '#0F172A' }}>Still need help?</strong> Email{' '}
            <a href={`mailto:${COMPANY.email}`} style={{ color: '#0B4FD8', fontWeight: '700' }}>{COMPANY.email}</a>
            {' '}or call or WhatsApp{' '}
            <a href="https://wa.me/2349072688238" target="_blank" rel="noopener noreferrer" style={{ color: '#0B4FD8', fontWeight: '700' }}>0907 268 8238</a>.
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import {
  Phone, Mail, MapPin, ShieldCheck, Store, ShoppingBasket,
  MessageCircle, FileText, Lock, Globe, SlidersHorizontal
} from 'lucide-react';

import { GADA_APPS } from '../data/gadaApps';

// Same layout as the footer on the live site, with the corrected details:
// real links for all three apps, riders and agents sign up only in Gada Ride,
// no certification badges.
// Gada's own social accounts (checked 26 December 2026). The Facebook page
// facebook.com/ourgadaride is left out: it says "This content isn't available".
const IG_SVG = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);
const SOCIALS = [
  { label: '@gadamarketplace_', title: 'Gada Marketplace on Instagram', platform: 'Instagram', href: 'https://www.instagram.com/gadamarketplace_/', icon: IG_SVG },
  { label: '@gada.ride', title: 'Gada Ride on Instagram', platform: 'Instagram', href: 'https://www.instagram.com/gada.ride/', icon: IG_SVG },
  {
    label: '@gada.ride', title: 'Gada Ride on TikTok', platform: 'TikTok', href: 'https://www.tiktok.com/@gada.ride',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z" />
      </svg>
    )
  },
  {
    label: '@Gadaride', title: 'Gada Ride on X', platform: 'X', href: 'https://x.com/Gadaride',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  },
];

const smallLink = { color: '#CBD5E1', textDecoration: 'underline', textUnderlineOffset: '3px' };

export default function Footer({
  onOpenLegal,
  onOpenCookieSettings,
  onOpenPartnerRegistration
}) {
  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #0B132B 0%, #070B19 100%)',
        color: '#E2E8F0',
        paddingTop: '36px',
        paddingBottom: '20px',
        marginTop: 'auto',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        width: '100%'
      }}
    >
      <div style={{ width: '100%', padding: '0 clamp(16px, 3vw, 48px)' }}>
        {/* Top Partner CTA Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(11,79,216,0.3) 0%, rgba(255,107,0,0.2) 100%)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '24px',
            padding: '22px 32px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            boxShadow: '0 12px 36px rgba(0,0,0,0.3)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '11px', background: '#FF6B00', color: '#FFF', fontWeight: '800', padding: '2px 8px', borderRadius: '10px', textTransform: 'uppercase' }}>
                Join The Network
              </span>
              <span style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: '600' }}>
                Grow your business with Gada
              </span>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#FFF' }}>
              Are you a Food Vendor or Store Owner?
            </h3>
            <p style={{ fontSize: '13px', color: '#94A3B8', marginTop: '4px' }}>
              List your menu or products for free and Gada riders will deliver your orders.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenPartnerRegistration('vendor')}
              style={{
                background: '#0B4FD8',
                color: '#FFF',
                border: 'none',
                padding: '12px 22px',
                borderRadius: '14px',
                fontSize: '13px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(11,79,216,0.4)',
                transition: 'all 0.2s'
              }}
            >
              <Store size={18} />
              <span>Register as a Vendor</span>
            </button>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '28px',
            marginBottom: '24px'
          }}
        >
          {/* Column 1: Brand & Contact Info */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Contact us
            </h4>
            <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: '1.6', marginBottom: '20px' }}>
              Hyperlocal marketplace and on-demand delivery logistics connecting local restaurants, supermarkets, and farm markets directly to customer doorsteps with live location precision.
            </p>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={16} color="#FF6B00" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#FFF' }}>Phone:</strong>{' '}
                  <a href="tel:09072688238" style={{ color: '#E2E8F0', textDecoration: 'none' }}>0907 268 8238</a>
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} color="#60A5FA" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#FFF' }}>Email:</strong>{' '}
                  <a href="mailto:support@gadatechadmin.com" style={{ color: '#E2E8F0', textDecoration: 'none' }}>support@gadatechadmin.com</a>
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={16} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong style={{ color: '#FFF' }}>Office:</strong> 202 Festac Town, Lagos State, Nigeria
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MessageCircle size={16} color="#22C55E" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#FFF' }}>WhatsApp:</strong> <a href="https://wa.me/2349072688238" target="_blank" rel="noopener noreferrer" style={{ color: '#E2E8F0', textDecoration: 'none' }}>0907 268 8238</a>
                </span>
              </div>
            </div>

          </div>

          {/* Column 2: Follow us */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Follow us
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              {SOCIALS.map((sm) => (
                <li key={sm.title}>
                  <a
                    href={sm.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={sm.title}
                    aria-label={sm.title}
                    style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                    onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                  >
                    <span style={{ width: '15px', display: 'inline-flex', justifyContent: 'center', color: '#94A3B8' }}>{sm.icon}</span>
                    <span>{sm.label}</span>
                    <span style={{ fontSize: '11px', color: '#64748B' }}>{sm.platform}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Partners & Ecosystem */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Partners & Ecosystem
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px' }}>
              <li>
                <button
                  onClick={() => onOpenPartnerRegistration('vendor')}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFA000'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <img src={GADA_APPS.vendor.icon} alt="" style={{ width: '18px', height: '18px', borderRadius: '5px' }} />
                  <span>Register as a Vendor</span>
                </button>
              </li>

              <li>
                <div style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img src={GADA_APPS.ride.icon} alt="" style={{ width: '18px', height: '18px', borderRadius: '5px' }} />
                  <span>Become a Rider or Store Agent</span>
                </div>
                <div style={{ fontSize: '12px', color: '#94A3B8', margin: '4px 0 0 23px', lineHeight: 1.5 }}>
                  Sign up only in the Gada Ride app:{' '}
                  <a href={GADA_APPS.ride.android} target="_blank" rel="noopener noreferrer" style={smallLink}>Google Play</a>{' · '}
                  <a href={GADA_APPS.ride.ios} target="_blank" rel="noopener noreferrer" style={smallLink}>App Store</a>
                </div>
              </li>

              <li>
                <div style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <ShoppingBasket size={15} color="#FBBF24" />
                  <span>Market Run</span>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#0B132B', background: '#FBBF24', padding: '1px 7px', borderRadius: '999px', textTransform: 'uppercase' }}>
                    Coming soon
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: '#94A3B8', margin: '4px 0 0 23px', lineHeight: 1.5 }}>
                  Send us your market list. A Gada store agent buys the items at the market and a rider brings them to your door.
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal, Trust & Policies */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Legal & Compliance
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <li>
                <button
                  onClick={() => onOpenLegal('terms')}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <FileText size={15} color="#94A3B8" />
                  <span>Terms & Conditions</span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <Lock size={15} color="#94A3B8" />
                  <span>Privacy Policy</span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => onOpenLegal('cookies')}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <Globe size={15} color="#94A3B8" />
                  <span>Cookies Policy</span>
                </button>
              </li>

              <li>
                <button
                  onClick={onOpenCookieSettings}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <SlidersHorizontal size={15} color="#94A3B8" />
                  <span>Cookie settings</span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => onOpenLegal('compliance')}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <ShieldCheck size={15} color="#10B981" />
                  <span>Compliance & Company Info</span>
                </button>
              </li>

            </ul>
          </div>

          {/* Column 4: App Stores & Mobile Download */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Experience On Mobile
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <img src={GADA_APPS.marketplace.icon} alt="Gada Marketplace app icon" style={{ width: '36px', height: '36px', borderRadius: '9px' }} />
              <strong style={{ fontSize: '14px', color: '#FFF' }}>Gada Marketplace</strong>
            </div>
            <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: '1.5', marginBottom: '16px' }}>
              Order on the go and track your rider in real time with the Gada Marketplace app.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Google Play Button */}
              <a
                href={GADA_APPS.marketplace.android}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '14px',
                  padding: '7px 14px',
                  color: '#FFF',
                  textDecoration: 'none',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
              >
                <svg width="26" height="26" viewBox="0 0 512 512" fill="none">
                  <path d="M47.2 24.2C37.5 34.6 32 50.1 32 69.8v372.4c0 19.7 5.5 35.2 15.2 45.6l2.3 2.2L258 281.5V230.5L49.5 22l-2.3 2.2z" fill="#00E676" />
                  <path d="M331.4 354.9l-73.4-73.4v-51L331.4 157l3.8 2.2 87.2 49.5c24.9 14.1 24.9 37.3 0 51.5l-87.2 49.5-3.8 5.2z" fill="#FFD600" />
                  <path d="M258 281.5L49.5 490c13.7 14.6 36.3 16.3 62.4 1.5l219.5-124.6-73.4-85.4z" fill="#FF3D00" />
                  <path d="M258 230.5l73.4-85.4L111.9 20.5C85.8 5.7 63.2 7.4 49.5 22L258 230.5z" fill="#00B0FF" />
                </svg>
                <div>
                  <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#94A3B8', fontWeight: '700' }}>GET IT ON</div>
                  <div style={{ fontSize: '15px', fontWeight: '800', lineHeight: '1.2' }}>Google Play</div>
                </div>
              </a>

              {/* Apple App Store Button */}
              <a
                href={GADA_APPS.marketplace.ios}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '14px',
                  padding: '7px 14px',
                  color: '#FFF',
                  textDecoration: 'none',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
              >
                <svg width="26" height="26" viewBox="0 0 170 170" fill="currentColor">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.81-11.96-14.34-6.3-9.59-11.28-20.73-14.93-33.42-3.66-12.7-5.49-24.81-5.49-36.33 0-14.36 3.65-26.24 10.96-35.65 7.31-9.41 16.56-14.19 27.75-14.35 5.37 0 11.22 1.45 17.54 4.36 6.32 2.91 10.27 4.37 11.85 4.37 1.34 0 5.46-1.48 12.35-4.44 6.89-2.97 12.59-4.27 17.1-3.92 12.65.65 22.84 5.36 30.56 14.15-11.05 6.74-16.45 16.03-16.2 27.86.25 9.25 3.78 17.16 10.59 23.74 6.81 6.58 14.99 10.36 24.54 11.35-2.22 6.54-4.88 13.06-7.98 19.57zM119.22 31.84c0-7.39 2.68-14.36 8.04-20.91 5.36-6.55 12.01-10.53 19.95-11.93.44 1.3.66 2.5.66 3.6 0 7.39-2.73 14.44-8.19 21.14-5.46 6.7-12.27 10.63-20.46 11.78z" />
                </svg>
                <div>
                  <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#94A3B8', fontWeight: '700' }}>Download on the</div>
                  <div style={{ fontSize: '15px', fontWeight: '800', lineHeight: '1.2' }}>App Store</div>
                </div>
              </a>
            </div>

            {/* The other two Gada apps */}
            <div style={{ fontSize: '12px', color: '#94A3B8', lineHeight: 1.7, marginTop: '16px' }}>
              <div>
                <img src={GADA_APPS.ride.icon} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', verticalAlign: '-3px', marginRight: '6px' }} />
                <strong style={{ color: '#FFF' }}>Gada Ride</strong> (riders and agents):{' '}
                <a href={GADA_APPS.ride.android} target="_blank" rel="noopener noreferrer" style={smallLink}>Google Play</a>{' · '}
                <a href={GADA_APPS.ride.ios} target="_blank" rel="noopener noreferrer" style={smallLink}>App Store</a>
              </div>
              <div>
                <img src={GADA_APPS.vendor.icon} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', verticalAlign: '-3px', marginRight: '6px' }} />
                <strong style={{ color: '#FFF' }}>Gada Vendor</strong> (stores):{' '}
                <a href={GADA_APPS.vendor.android} target="_blank" rel="noopener noreferrer" style={smallLink}>Google Play</a>{' · '}
                <a href={GADA_APPS.vendor.ios} target="_blank" rel="noopener noreferrer" style={smallLink}>App Store</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '12px',
            color: '#64748B'
          }}
        >
          <div>
            © {new Date().getFullYear()} <strong>Gadatech Integrated Synergy Ltd</strong>. All rights reserved.
            <span style={{ margin: '0 8px' }}>•</span>
            Registered RC: 7357388
          </div>

        </div>
      </div>
    </footer>
  );
}

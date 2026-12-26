import React from 'react';
import {
  Phone, Mail, MapPin, ShieldCheck, Store, ShoppingBasket,
  MessageCircle, FileText, Lock, Globe, SlidersHorizontal
} from 'lucide-react';

import { GADA_APPS } from '../data/gadaApps';
import { StoreLinks } from './StoreIcons';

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


export default function Footer({
  onOpenLegal,
  onOpenCookieSettings,
  onOpenPartnerRegistration
}) {
  return (
    <footer
      style={{
        background: '#0B132B',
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
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '24px',
            padding: '22px 32px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px'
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
                <Phone size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#FFF' }}>Phone:</strong>{' '}
                  <a href="tel:09072688238" style={{ color: '#E2E8F0', textDecoration: 'none' }}>0907 268 8238</a>
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#FFF' }}>Email:</strong>{' '}
                  <a href="mailto:support@gadatechadmin.com" style={{ color: '#E2E8F0', textDecoration: 'none' }}>support@gadatechadmin.com</a>
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={16} color="#94A3B8" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong style={{ color: '#FFF' }}>Office:</strong> 202 Festac Town, Lagos State, Nigeria
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MessageCircle size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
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
                  onMouseEnter={e => e.currentTarget.style.color = '#FFF'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <img src={GADA_APPS.vendor.icon} alt="" style={{ width: '18px', height: '18px', borderRadius: '5px' }} />
                  <span>Register as a Vendor</span>
                </button>
              </li>

              <li>
                <div style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img src={GADA_APPS.ride.icon} alt="" style={{ width: '18px', height: '18px', borderRadius: '5px' }} />
                  <span>Become a Rider</span>
                </div>
              </li>

              <li>
                <div style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img src={GADA_APPS.ride.icon} alt="" style={{ width: '18px', height: '18px', borderRadius: '5px' }} />
                  <span>Become a Store Agent</span>
                </div>
              </li>

              <li>
                <div style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <ShoppingBasket size={15} color="#94A3B8" />
                  <span>Market Run</span>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#FFFFFF', background: '#FF6B00', padding: '1px 7px', borderRadius: '999px', textTransform: 'uppercase' }}>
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
                  <ShieldCheck size={15} color="#94A3B8" />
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

            <StoreLinks app={GADA_APPS.marketplace} size={46} iconSize={22} gap="10px" border="1px solid #FFFFFF" hoverBackground="#E2E8F0" />

            {/* The other two Gada apps */}
            <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px' }}>
                <img src={GADA_APPS.ride.icon} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', marginRight: '2px' }} />
                <strong style={{ color: '#FFF' }}>Gada Ride</strong> (riders and agents)
                <span style={{ marginLeft: 'auto' }}><StoreLinks app={GADA_APPS.ride} size={26} iconSize={13} gap="5px" border="1px solid #FFFFFF" hoverBackground="#E2E8F0" /></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px' }}>
                <img src={GADA_APPS.vendor.icon} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', marginRight: '2px' }} />
                <strong style={{ color: '#FFF' }}>Gada Vendor</strong> (stores)
                <span style={{ marginLeft: 'auto' }}><StoreLinks app={GADA_APPS.vendor} size={26} iconSize={13} gap="5px" border="1px solid #FFFFFF" hoverBackground="#E2E8F0" /></span>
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

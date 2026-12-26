import React from 'react';
import {
  Phone, Mail, MapPin, ShieldCheck, Store, Bike, ShoppingBasket,
  MessageCircle, FileText, Lock, Globe, SlidersHorizontal
} from 'lucide-react';

import { GADA_APPS, GADA_APP_LIST } from '../data/gadaApps';

const RIDE_APP = GADA_APPS.ride;

// Riders and agents register only in the Gada Ride app. Wording follows the app's role descriptions.
const APP_ONLY_BANNERS = [
  {
    key: 'rider',
    kicker: 'For riders',
    title: 'Ride with Gada',
    text: 'Pick up completed orders from vendors and agents and deliver them safely to customers. Register in the Gada Ride app.',
    Icon: Bike,
    background: '#047857',
    buttonColor: '#047857',
  },
  {
    key: 'agent',
    kicker: 'For market agents',
    title: 'Become a Gada agent',
    text: 'Receive Market Run requests, buy the items at the market and hand them to a rider for delivery. Register in the Gada Ride app, then complete your verification at our office.',
    Icon: ShoppingBasket,
    background: '#EA580C',
    buttonColor: '#C2410C',
  },
  {
    key: 'market-run',
    kicker: 'For customers',
    title: 'Market Run',
    text: 'Send us your market list. A Gada agent buys the items at the market and a rider brings them to your door.',
    Icon: ShoppingBasket,
    background: '#6D28D9',
    comingSoon: true,
  },
];

export default function Footer({
  onOpenLegal,
  onOpenCookieSettings,
  onOpenPartnerRegistration
}) {
  return (
    <>
    {/* Partner sections sit on the light page background, above the dark footer */}
    <section style={{ width: '100%', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', padding: '48px 0', marginTop: 'auto' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
        {/* Top Partner CTA Banner */}
        <div
          style={{
            background: '#0B4FD8',
            border: 'none',
            borderRadius: '24px',
            padding: '28px 36px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            boxShadow: '0 10px 28px rgba(11,79,216,0.18)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: '600' }}>
                For businesses
              </span>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#FFF' }}>
              Sell on Gada
            </h3>
            <p style={{ fontSize: '13px', color: '#DBEAFE', marginTop: '4px' }}>
              Own a restaurant, pharmacy or shop? List your items for free and we'll handle delivery.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenPartnerRegistration('vendor')}
              style={{
                background: '#FFFFFF',
                color: '#0B4FD8',
                border: 'none',
                padding: '12px 22px',
                borderRadius: '14px',
                fontSize: '13px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(15,23,42,0.15)',
                transition: 'all 0.2s'
              }}
            >
              <Store size={18} />
              <span>Register as a Vendor</span>
            </button>
          </div>
        </div>

        {/* Rider and agent banners (sign-up only in the Gada Ride app) and Market Run (coming soon) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '20px',
            marginBottom: 0
          }}
        >
          {APP_ONLY_BANNERS.map(({ key, kicker, title, text, Icon, background, buttonColor, comingSoon }) => (
            <div
              key={key}
              style={{
                background,
                borderRadius: '24px',
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '24px',
                boxShadow: '0 10px 28px rgba(15,23,42,0.12)'
              }}
            >
              <div style={{ flex: '1 1 420px', maxWidth: '720px' }}>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <Icon size={15} /> {kicker}
                </span>
                <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#FFF' }}>{title}</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', marginTop: '4px', lineHeight: 1.6 }}>{text}</p>
              </div>
              {comingSoon ? (
                <span style={{ background: '#FFFFFF', color: background, padding: '10px 18px', borderRadius: '12px', fontSize: '13px', fontWeight: '800' }}>
                  Coming soon
                </span>
              ) : (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {[['Get it on Google Play', RIDE_APP.android], ['Download on the App Store', RIDE_APP.ios]].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ background: '#FFFFFF', color: buttonColor, padding: '10px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: '800', textDecoration: 'none' }}
                  >
                    {label}
                  </a>
                ))}
              </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>

    <footer
      style={{
        background: 'linear-gradient(180deg, #0B132B 0%, #070B19 100%)',
        color: '#E2E8F0',
        paddingTop: '64px',
        paddingBottom: '32px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        width: '100%'
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
        {/* Main Footer Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '40px',
            marginBottom: '48px'
          }}
        >
          {/* Column 1: Brand & Contact Info */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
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

          {/* Column 3: Legal, Trust & Policies */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Legal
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

          {/* Column 4: the three Gada apps */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Our apps
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {GADA_APP_LIST.map((app) => (
                <div key={app.name}>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#FFF' }}>{app.name}</div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>{app.for}</div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '13px' }}>
                    <a href={app.android} target="_blank" rel="noopener noreferrer" style={{ color: '#CBD5E1', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Google Play</a>
                    <a href={app.ios} target="_blank" rel="noopener noreferrer" style={{ color: '#CBD5E1', textDecoration: 'underline', textUnderlineOffset: '3px' }}>App Store</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Compliance Statement */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '24px',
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

    </>
  );
}

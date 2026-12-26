import React, { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, ShieldCheck, Store, UserCheck, Bike,
  ExternalLink, Heart, Sparkles, CheckCircle2, ChevronRight, HelpCircle,
  MessageCircle, FileText, Lock, Globe, X
} from 'lucide-react';

import { GADA_APPS, GADA_APP_LIST } from '../data/gadaApps';

const RIDE_APP = GADA_APPS.ride;

export default function Footer({
  onOpenLegal,
  onOpenCookieSettings,
  onOpenPartnerRegistration,
  onNavigateToMarketRun
}) {
  const [showRideApp, setShowRideApp] = useState(false);
  return (
    <>
    <footer
      style={{
        background: 'linear-gradient(180deg, #0B132B 0%, #070B19 100%)',
        color: '#E2E8F0',
        paddingTop: '64px',
        paddingBottom: '32px',
        marginTop: 'auto',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        width: '100%'
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
        {/* Top Partner CTA Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(11,79,216,0.3) 0%, rgba(255,107,0,0.2) 100%)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '24px',
            padding: '28px 36px',
            marginBottom: '56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            boxShadow: '0 12px 36px rgba(0,0,0,0.3)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: '600' }}>
                For businesses
              </span>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#FFF' }}>
              Sell on Gada
            </h3>
            <p style={{ fontSize: '13px', color: '#94A3B8', marginTop: '4px' }}>
              Own a restaurant, pharmacy or shop? List your items for free and we'll handle delivery.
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '40px',
            marginBottom: '48px'
          }}
        >
          {/* Column 1: Brand & Contact Info */}
          <div>
            <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: '1.6', marginBottom: '20px' }}>
              Gada Marketplace delivers food, medicine and groceries from local stores in Nigeria.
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

          {/* Column 2: Partners & Ecosystem */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFF', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Work with us
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <li>
                <button
                  onClick={() => onOpenPartnerRegistration('vendor')}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFA000'}
                  onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                >
                  <Store size={15} color="#FFA000" />
                  <span>Register as a Vendor</span>
                </button>
              </li>

              <li>
                <a
                  href="#rider-signup"
                  onClick={(e) => { e.preventDefault(); setShowRideApp(true); }}
                  style={{ color: '#CBD5E1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Bike size={15} color="#10B981" />
                  <span>Become a Rider or Agent (app only)</span>
                </a>
              </li>

              <li>
                <button
                  onClick={onNavigateToMarketRun}
                  style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'left' }}
                >
                  <Sparkles size={15} color="#FBBF24" />
                  <span>Market Run (coming soon)</span>
                </button>
              </li>


            </ul>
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
                  style={{
                    color: '#60A5FA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontWeight: '700'
                  }}
                >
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
            Registered RC: 7357388 (CAC Nigeria)
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={onOpenCookieSettings}
              style={{ color: '#94A3B8', textDecoration: 'underline', cursor: 'pointer', background: 'none', border: 'none', fontSize: '12px' }}
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>

    {/* Riders and agents sign up only in the Gada Ride app, not on the website */}
    {showRideApp && (
      <div className="modal-overlay" onClick={() => setShowRideApp(false)} style={{ zIndex: 2600 }}>
        <div
          className="modal-card"
          onClick={(e) => e.stopPropagation()}
          style={{ maxWidth: '440px', width: '92%', borderRadius: '20px', padding: '24px', position: 'relative' }}
        >
          <button
            type="button"
            onClick={() => setShowRideApp(false)}
            aria-label="Close"
            style={{ position: 'absolute', top: '16px', right: '16px', background: '#F1F5F9', border: 'none', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#334155' }}
          >
            <X size={18} />
          </button>
          <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <Bike size={24} />
          </span>
          <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 8px' }}>Riders and agents register in the app</h3>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6, margin: '0 0 8px' }}>
            You can only register as a rider or an agent in the <strong>Gada Ride</strong> app. There is no rider or agent sign-up on this website.
          </p>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6, margin: '0 0 20px' }}>
            Download Gada Ride, create your account and complete your verification in the app.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href={RIDE_APP.android} target="_blank" rel="noopener noreferrer" style={{ flex: '1 1 160px', textAlign: 'center', background: '#0F172A', color: '#FFFFFF', borderRadius: '10px', padding: '12px 16px', fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
              Gada Ride on Google Play
            </a>
            <a href={RIDE_APP.ios} target="_blank" rel="noopener noreferrer" style={{ flex: '1 1 160px', textAlign: 'center', background: '#0F172A', color: '#FFFFFF', borderRadius: '10px', padding: '12px 16px', fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
              Gada Ride on the App Store
            </a>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

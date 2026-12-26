import React from 'react';
import { Store, Bike, ShieldCheck, Tag, BadgeCheck, ArrowRight } from 'lucide-react';
import { GADA_APPS } from '../data/gadaApps';

/**
 * Same layout as the live site's three review cards, but with plain facts about
 * each role instead of made-up people, quotes and numbers.
 */
const ROLES = [
  {
    type: 'vendor',
    typeLabel: 'Vendor Partner',
    pill: 'Free to list',
    PillIcon: Tag,
    who: 'For restaurants, pharmacies and shops',
    text: 'List your menu or products on Gada Marketplace. Customers near you order on the website and in the Gada Marketplace app, and Gada riders deliver to their door.',
    footerTitle: 'Gada business portal',
    footerSub: 'Sign up online, then run your store in the Gada Vendor app',
    appIcon: GADA_APPS.vendor.icon,
    appIconAlt: 'Gada Vendor app icon',
  },
  {
    type: 'rider',
    typeLabel: 'Dispatch Rider',
    pill: 'Gada Ride app',
    appIcon: GADA_APPS.ride.icon,
    who: 'For delivery riders',
    text: 'Pick up completed orders from vendors and agents and deliver them safely to customers. Delivery requests come to you in the Gada Ride app.',
    footerTitle: 'Gada Ride app',
    footerSub: 'Riders and agents sign up only in this app',
  },
  {
    type: 'agent',
    typeLabel: 'Store Agent',
    pill: 'Verified at our office',
    PillIcon: BadgeCheck,
    appIcon: GADA_APPS.ride.icon,
    who: 'For market agents',
    text: 'Take shopping requests, buy the items at the market and hand them to a Gada rider for delivery. Sign up in the Gada Ride app, then complete your verification at our office.',
    footerTitle: 'Gada Ride app',
    footerSub: 'Riders and agents sign up only in this app',
  },
];

const THEMES = {
  vendor: { Icon: Store, borderColor: '#FED7AA', bgBadge: '#FFF4EC', textBadge: '#EA580C', accentColor: '#FF6B00' },
  rider: { Icon: Bike, borderColor: '#A7F3D0', bgBadge: '#ECFDF5', textBadge: '#047857', accentColor: '#059669' },
  agent: { Icon: ShieldCheck, borderColor: '#BFDBFE', bgBadge: '#EFF6FF', textBadge: '#1D4ED8', accentColor: '#0B4FD8' },
};

const storeLink = (color) => ({
  fontSize: '12px',
  fontWeight: '800',
  color,
  textDecoration: 'none',
  border: `1px solid ${color}33`,
  background: '#FFFFFF',
  borderRadius: '8px',
  padding: '5px 9px',
  whiteSpace: 'nowrap',
});

export default function RolesShowcase({ onOpenPartnerRegistration }) {
  return (
    <section
      style={{
        width: '100%',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
        borderTop: '1px solid #E2E8F0',
        borderBottom: '1px solid #E2E8F0',
        padding: '48px 20px 56px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        {/* Headline */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 36px' }}>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: '900',
              color: '#0F172A',
              lineHeight: 1.2,
              letterSpacing: '-0.5px',
              margin: '0 0 10px 0'
            }}
          >
            Join Gada as a <span style={{ color: '#FF6B00' }}>Vendor</span>, <span style={{ color: '#059669' }}>Rider</span> or <span style={{ color: '#0B4FD8' }}>Store Agent</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(14px, 2vw, 16px)',
              color: '#64748B',
              lineHeight: 1.5,
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            Three ways to work with Gada. Vendors sign up on the Gada business portal. Riders and store agents sign up in the Gada Ride app.
          </p>
        </div>

        {/* 3 role cards (Vendor, Rider, Agent) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '24px'
          }}
        >
          {ROLES.map((role) => {
            const theme = THEMES[role.type];
            const { Icon, } = theme;
            const { PillIcon } = role;

            return (
              <div
                key={role.type}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  border: `1.5px solid ${theme.borderColor}`,
                  padding: '24px',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.07)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.03)';
                }}
              >
                {/* Card top: role badge and key fact */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontWeight: '800',
                        background: theme.bgBadge,
                        color: theme.textBadge,
                        border: `1px solid ${theme.borderColor}`
                      }}
                    >
                      <Icon size={14} color={theme.textBadge} />
                      <span>{role.typeLabel}</span>
                    </span>

                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '800',
                        color: theme.accentColor,
                        background: '#F8FAFC',
                        padding: '3px 8px',
                        borderRadius: '8px',
                        border: '1px solid #E2E8F0',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {PillIcon
                        ? <PillIcon size={12} />
                        : <img src={role.appIcon} alt="" style={{ width: '14px', height: '14px', borderRadius: '4px' }} />}
                      <span>{role.pill}</span>
                    </span>
                  </div>

                  <div style={{ fontSize: '13px', fontWeight: '800', color: '#0F172A', marginBottom: '10px' }}>
                    {role.who}
                  </div>

                  <p
                    style={{
                      fontSize: '13.5px',
                      color: '#334155',
                      lineHeight: 1.6,
                      margin: '0 0 20px 0'
                    }}
                  >
                    {role.text}
                  </p>
                </div>

                {/* Card footer: where to sign up */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    paddingTop: '16px',
                    borderTop: '1px solid #F1F5F9',
                    flexWrap: 'wrap'
                  }}
                >
                  {role.appIcon ? (
                    <img
                      src={role.appIcon}
                      alt={role.appIconAlt || 'Gada Ride app icon'}
                      style={{ width: '46px', height: '46px', borderRadius: '12px', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
                    />
                  ) : (
                  <span
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      border: `2px solid ${theme.accentColor}`,
                      background: theme.bgBadge,
                      color: theme.accentColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  )}

                  <div style={{ flex: '1 1 140px', minWidth: 0 }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                      {role.footerTitle}
                    </h4>
                    <div style={{ fontSize: '12px', color: '#475569', fontWeight: '600', marginTop: '1px' }}>
                      {role.footerSub}
                    </div>
                  </div>

                  {role.type === 'vendor' ? (
                    <button
                      type="button"
                      onClick={onOpenPartnerRegistration}
                      style={{ ...storeLink(theme.textBadge), cursor: 'pointer', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      Register as a Vendor <ArrowRight size={13} />
                    </button>
                  ) : (
                    <span style={{ display: 'inline-flex', gap: '6px' }}>
                      <a href={GADA_APPS.ride.android} target="_blank" rel="noopener noreferrer" style={storeLink(theme.textBadge)}>Google Play</a>
                      <a href={GADA_APPS.ride.ios} target="_blank" rel="noopener noreferrer" style={storeLink(theme.textBadge)}>App Store</a>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

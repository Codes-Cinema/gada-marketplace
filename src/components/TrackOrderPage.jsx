import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft, Phone, MessageSquare, CheckCircle, Clock, MapPin, Bike, Store, RefreshCw, AlertCircle, Package
} from 'lucide-react';
import { marketplaceApi, naira } from '../api/marketplace';
import LiveRiderMapTracking from './tracking/LiveRiderMapTracking';
import OrderDeliveredModal from './tracking/OrderDeliveredModal';

const POLL_MS = 15000;
const FINAL_STATUSES = ['completed', 'cancelled'];

// Generic explanation for each canonical step. Timing and names come from the server.
const STEP_HINTS = {
  pending: 'Waiting for payment confirmation',
  confirmed: 'The store has received your order',
  preparing: 'The store is preparing your items',
  on_the_way: 'Your rider is on the way to you',
  completed: 'Your order has been delivered',
};

const STEP_ICONS = {
  pending: Clock,
  confirmed: CheckCircle,
  preparing: Store,
  on_the_way: Bike,
  completed: CheckCircle,
};

const formatTime = (iso) =>
  iso ? new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : null;

const humanize = (value) => (value ? String(value).replace(/_/g, ' ') : '');

export default function TrackOrderPage({ order, onBack }) {
  const orderId = order?.id;

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [deliveredOpen, setDeliveredOpen] = useState(false);
  const deliveredShownRef = useRef(false);

  // Real data: the order, its timeline (steps, rider, PIN) from the server.
  const load = useCallback(async () => {
    if (!orderId) return;
    setRefreshing(true);
    try {
      const [orderRes, timeline] = await Promise.all([
        marketplaceApi.getOrder(orderId),
        marketplaceApi.getOrderTimeline(orderId).catch(() => null),
      ]);
      setDetail({ ...orderRes, timeline, pin: timeline?.pin ?? null });
      setUpdatedAt(new Date());
      setError('');
    } catch (err) {
      setError(err?.message || 'We could not load this order.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [orderId]);

  const status = detail?.status;
  const isFinal = FINAL_STATUSES.includes(status);

  useEffect(() => {
    setLoading(true);
    setDetail(null);
    deliveredShownRef.current = false;
    load();
  }, [load]);

  // Keep the page live until the order reaches a final state.
  useEffect(() => {
    if (!orderId || isFinal) return undefined;
    const id = setInterval(load, POLL_MS);
    return () => clearInterval(id);
  }, [orderId, isFinal, load]);

  // Celebrate once, when the server reports the order as delivered.
  useEffect(() => {
    if (status === 'completed' && !deliveredShownRef.current) {
      deliveredShownRef.current = true;
      setDeliveredOpen(true);
    }
  }, [status]);

  if (!orderId) {
    return (
      <PageShell onBack={onBack}>
        <EmptyState text="No order selected. Open an order from My Orders to track it." />
      </PageShell>
    );
  }

  if (loading && !detail) {
    return (
      <PageShell onBack={onBack}>
        <EmptyState text="Loading your order…" />
      </PageShell>
    );
  }

  if (!detail) {
    return (
      <PageShell onBack={onBack}>
        <div style={{ textAlign: 'center', padding: '48px 16px' }}>
          <AlertCircle size={36} color="#DC2626" />
          <p style={{ marginTop: 12, color: '#475569' }}>{error || 'We could not load this order.'}</p>
          <button type="button" onClick={load} style={primaryButton}>Try again</button>
        </div>
      </PageShell>
    );
  }

  const timeline = detail.timeline || {};
  const steps = timeline.steps || [];
  const otherEvents = timeline.other_events || [];
  const rider = timeline.rider || detail.rider || null;
  const vendor = detail.vendor || {};
  const items = Array.isArray(detail.items) ? detail.items : [];

  const firstPending = steps.findIndex((s) => !s.completed);
  const activeIndex = firstPending === -1 ? steps.length - 1 : firstPending;
  const isCancelled = status === 'cancelled';
  // The badge names the stage the order is at now (not the next one still to come).
  const statusStep = steps.find((s) => s.status === status);
  const lastDoneStep = [...steps].reverse().find((s) => s.completed);
  const currentLabel = isCancelled
    ? 'Cancelled'
    : statusStep?.label || lastDoneStep?.label || humanize(status);
  const showMap = !isFinal && (status === 'on_the_way' || (rider && (rider.lat || rider.current_location)));

  return (
    <PageShell onBack={onBack}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>Track Order #{detail.order_number}</h1>
              <span style={{
                fontSize: 11,
                background: status === 'completed' ? '#DCFCE7' : isCancelled ? '#FEE2E2' : '#FFF4EC',
                color: status === 'completed' ? '#166534' : isCancelled ? '#991B1B' : '#FF6B00',
                fontWeight: 800, padding: '2px 8px', borderRadius: 12,
              }}>
                {currentLabel}
              </span>
            </div>
            <p style={{ fontSize: 12, color: '#64748B', marginTop: 4 }}>
              {isCancelled
                ? 'This order was cancelled.'
                : status === 'completed'
                  ? 'Delivered successfully.'
                  : updatedAt
                    ? `Last updated ${formatTime(updatedAt)}`
                    : ''}
            </p>
          </div>
          {!isFinal && (
            <button type="button" onClick={load} disabled={refreshing} style={secondaryButton}>
              <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} /> Refresh
            </button>
          )}
        </div>

        {error && (
          <div style={{ background: '#FEF2F2', color: '#991B1B', padding: '10px 14px', borderRadius: 12, fontSize: 13, marginBottom: 16 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {/* Timeline */}
          <div style={card}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>Order progress</h2>
            <p style={{ fontSize: 12, color: '#64748B', marginBottom: 24 }}>Updates from the store and your rider</p>

            {steps.length === 0 && <div style={{ fontSize: 13, color: '#64748B' }}>No updates yet.</div>}

            {steps.map((step, idx) => {
              const done = !!step.completed;
              const current = !done && idx === activeIndex;
              const Icon = STEP_ICONS[step.status] || CheckCircle;
              const last = idx === steps.length - 1;
              return (
                <div key={step.status} style={{ display: 'flex', gap: 16, position: 'relative', paddingBottom: last ? 0 : 28 }}>
                  {!last && (
                    <div style={{ position: 'absolute', left: 17, top: 36, bottom: 0, width: 2, background: done ? '#10B981' : '#E2E8F0' }} />
                  )}
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%', flexShrink: 0, zIndex: 2,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: done ? '#10B981' : current ? '#FF6B00' : '#F1F5F9',
                    color: done || current ? '#FFF' : '#94A3B8',
                    boxShadow: current ? '0 0 0 4px rgba(255,107,0,0.2)' : 'none',
                  }}>
                    <Icon size={16} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <h4 style={{ fontSize: 15, fontWeight: 800, color: done || current ? '#0F172A' : '#94A3B8' }}>{step.label}</h4>
                      <span style={{ fontSize: 11, fontWeight: 700, color: current ? '#FF6B00' : done ? '#10B981' : '#94A3B8' }}>
                        {done ? (formatTime(step.reached_at) || 'Done') : current ? 'In progress' : 'Pending'}
                      </span>
                    </div>
                    <p style={{ fontSize: 13, color: done || current ? '#475569' : '#94A3B8', marginTop: 4 }}>
                      {STEP_HINTS[step.status] || ''}
                    </p>
                  </div>
                </div>
              );
            })}

            {otherEvents.length > 0 && (
              <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#64748B', marginBottom: 8 }}>Other updates</div>
                {otherEvents.map((e, i) => (
                  <div key={`${e.status}-${i}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', color: '#475569' }}>
                    <span>{e.label}</span>
                    <span style={{ color: '#94A3B8' }}>{formatTime(e.reached_at)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {showMap && (
              <LiveRiderMapTracking
                riderLat={rider?.lat}
                riderLng={rider?.lng}
                riderName={rider?.name}
                storeName={vendor.name}
                storeLat={vendor.latitude ?? vendor.lat}
                storeLng={vendor.longitude ?? vendor.lng}
                updatedAt={updatedAt}
              />
            )}

            <div style={card}>
              <div style={sectionLabel}>Your rider</div>
              {rider ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FFF4EC', color: '#FF6B00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                      {(rider.name || 'R').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>{rider.name || 'Rider'}</div>
                      {rider.current_location && (
                        <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{rider.current_location}</div>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {rider.phone ? (
                      <a
                        href={`tel:${rider.phone}`}
                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 13, borderRadius: 14, background: '#059669', color: '#FFF', fontWeight: 800, textDecoration: 'none' }}
                      >
                        <Phone size={16} /> Call rider
                      </a>
                    ) : (
                      <button type="button" disabled style={{ ...disabledButton, flex: 1 }}>
                        <Phone size={16} /> Call rider
                      </button>
                    )}
                    <button
                      type="button"
                      disabled
                      title="In-app chat is coming soon"
                      style={{ ...disabledButton, flex: 1 }}
                    >
                      <MessageSquare size={16} /> Chat (coming soon)
                    </button>
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 13, color: '#64748B' }}>A rider will be assigned once your order is ready.</div>
              )}
            </div>

            {detail.pin && !isFinal && (
              <div style={card}>
                <div style={sectionLabel}>Handover PIN</div>
                <div style={{ fontSize: 12, color: '#9A3412', marginBottom: 6 }}>Give this PIN to your rider when they arrive</div>
                <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 6, color: '#FF6B00' }}>{detail.pin}</div>
              </div>
            )}

            <div style={card}>
              <div style={sectionLabel}>Order summary</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Store size={16} color="#0B4FD8" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <span style={{ fontSize: 11, color: '#64748B', display: 'block' }}>Store</span>
                    <strong style={{ color: '#0F172A' }}>{vendor.name || 'Store'}</strong>
                    {vendor.address && <div style={{ fontSize: 11, color: '#64748B' }}>{vendor.address}</div>}
                  </div>
                </div>
                {detail.delivery_address && (
                  <div style={{ display: 'flex', gap: 10 }}>
                    <MapPin size={16} color="#FF6B00" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <span style={{ fontSize: 11, color: '#64748B', display: 'block' }}>Delivery address</span>
                      <strong style={{ color: '#0F172A' }}>{detail.delivery_address}</strong>
                    </div>
                  </div>
                )}
                {items.length > 0 && (
                  <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: 12 }}>
                    {items.map((item, i) => (
                      <div key={item.id ?? i} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', color: '#475569' }}>
                        <span>{item.quantity ?? 1} × {item.product_name ?? item.name ?? 'Item'}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ paddingTop: 12, borderTop: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Total paid</span>
                  <strong style={{ color: '#0F172A', fontSize: 15 }}>{naira(detail.total)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OrderDeliveredModal
        isOpen={deliveredOpen}
        onClose={() => setDeliveredOpen(false)}
        orderNumber={detail.order_number}
        riderName={rider?.name}
        destinationAddress={detail.delivery_address}
        totalAmount={detail.total}
        onReturnHome={onBack}
      />
    </PageShell>
  );
}

function PageShell({ onBack, children }) {
  return (
    <div className="track-order-page" style={{ width: '100%', minHeight: '100vh', background: '#F8FAFC' }}>
      <div style={{ padding: '16px 32px', background: '#FFF', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button type="button" onClick={onBack} aria-label="Back" style={{ width: 38, height: 38, borderRadius: '50%', background: '#F1F5F9', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ArrowLeft size={18} />
        </button>
        <Package size={18} color="#64748B" />
      </div>
      {children}
    </div>
  );
}

function EmptyState({ text }) {
  return <div style={{ textAlign: 'center', padding: '48px 16px', color: '#64748B' }}>{text}</div>;
}

const card = { background: '#FFF', borderRadius: 24, padding: 24, border: '1px solid #E2E8F0', boxShadow: '0 4px 16px rgba(0,0,0,0.02)' };
const sectionLabel = { fontSize: 12, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 };
const primaryButton = { marginTop: 16, padding: '10px 18px', borderRadius: 12, background: '#FF6B00', color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer' };
const disabledButton = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 13, borderRadius: 14, background: '#E2E8F0', color: '#94A3B8', fontWeight: 800, border: 'none', cursor: 'not-allowed' };
const secondaryButton = { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 12, background: '#F1F5F9', color: '#0F172A', border: 'none', fontWeight: 700, fontSize: 13, cursor: 'pointer' };

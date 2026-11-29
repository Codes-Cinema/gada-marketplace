import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Truck, MapPin, Clock, Phone, Loader2, RefreshCw, XCircle, Check, Bike, Package } from 'lucide-react';
import { logisticsApi } from '../api/logistics';
import { naira } from '../api/marketplace';

const ORANGE = '#FF6B00';
const FILTERS = [['all', 'All'], ['active', 'Active'], ['completed', 'Delivered'], ['cancelled', 'Cancelled']];

const titleCase = (s = '') => String(s).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const dateTime = (iso) => (iso ? new Date(iso).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' }) : '');

const card = { background: '#FFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18, marginBottom: 14 };

const pillFor = (status = '') => {
  if (/deliver|complete/i.test(status)) return { text: 'Delivered', bg: '#ECFDF5', color: '#15803D' };
  if (/cancel|fail/i.test(status)) return { text: 'Cancelled', bg: '#FEF2F2', color: '#B91C1C' };
  return { text: titleCase(status), bg: '#FFF7ED', color: '#C2410C' };
};

const ghostButton = {
  padding: '10px 14px', borderRadius: 12, border: '1px solid #E2E8F0', background: '#FFF',
  fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6,
};

/** Logistics delivery history: filters, pagination, timeline detail and cancel. */
export default function LogisticsOrdersList() {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailBusy, setDetailBusy] = useState(false);

  const load = useCallback(async (nextPage, reset) => {
    setLoading(true);
    setError('');
    try {
      const res = await logisticsApi.listOrders({ status: filter, page: nextPage });
      setItems((prev) => (reset ? res.items : [...prev, ...res.items]));
      setHasMore(res.hasMore);
      setPage(nextPage);
    } catch (err) {
      setError(err.message || 'Could not load your deliveries.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { load(1, true); }, [load]);

  const fetchDetail = useCallback(async (order) => {
    setDetailBusy(true);
    setError('');
    try {
      setDetail(await logisticsApi.trackOrder(order.id));
    } catch (err) {
      setError(err.message || 'We could not load this delivery.');
    } finally {
      setDetailBusy(false);
    }
  }, []);

  const openDetail = (order) => {
    setSelected(order);
    setDetail(null);
    fetchDetail(order);
  };

  const closeDetail = () => {
    setSelected(null);
    setDetail(null);
    setError('');
  };

  // Live updates while the delivery is still moving.
  const live = !!selected && !/deliver|complete|cancel|fail/i.test(selected.status);
  useEffect(() => {
    if (!live) return undefined;
    const t = setInterval(() => fetchDetail(selected), 30000);
    return () => clearInterval(t);
  }, [live, selected, fetchDetail]);

  const cancel = async () => {
    if (!selected || !window.confirm('Cancel this delivery? Eligible payments are refunded to your wallet.')) return;
    setDetailBusy(true);
    setError('');
    try {
      await logisticsApi.cancelOrder(selected.id);
      closeDetail();
      load(1, true);
    } catch (err) {
      setError(err.message || 'We could not cancel this delivery.');
    } finally {
      setDetailBusy(false);
    }
  };

  const errorBox = error && (
    <p role="alert" style={{ color: '#B91C1C', background: '#FEF2F2', borderRadius: 10, padding: '10px 12px', fontSize: 13 }}>{error}</p>
  );

  if (selected) {
    const steps = detail?.events || [];
    const pill = pillFor(selected.status);
    const cancellable = !/deliver|complete|cancel|fail/i.test(selected.status);
    return (
      <div>
        <button type="button" onClick={closeDetail} style={{ ...ghostButton, marginBottom: 14 }}>
          <ArrowLeft size={16} /> All deliveries
        </button>
        {errorBox}
        <div style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: ORANGE, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}><Truck size={22} /></div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: ORANGE, letterSpacing: 0.5 }}>{detail?.trackingNumber || selected.trackingNumber || `DELIVERY #${selected.id}`}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#0F172A' }}>{titleCase(selected.status)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ padding: '8px 14px', borderRadius: 12, background: pill.bg, color: pill.color, fontWeight: 800, fontSize: 13 }}>{pill.text}</span>
            <button type="button" onClick={() => fetchDetail(selected)} aria-label="Refresh" style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid #E2E8F0', background: '#FFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {detailBusy ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
            </button>
          </div>
        </div>

        <div style={card}>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', marginBottom: 14 }}>Delivery timeline</div>
          {!detail && detailBusy && <div style={{ textAlign: 'center', padding: 16 }}><Loader2 size={20} className="animate-spin" color={ORANGE} /></div>}
          {detail && steps.length === 0 && <div style={{ fontSize: 13, color: '#64748B' }}>No updates yet.</div>}
          {steps.map((ev, i) => {
            const done = i === 0 ? true : false;
            return (
              <div key={i} style={{ display: 'flex', gap: 14, position: 'relative', paddingBottom: i < steps.length - 1 ? 18 : 0 }}>
                {i < steps.length - 1 && <div style={{ position: 'absolute', left: 17, top: 36, bottom: 0, width: 2, background: '#E2E8F0' }} />}
                <div style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0, background: done ? '#4ADE80' : '#F1F5F9', color: done ? '#FFF' : '#94A3B8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {done ? <Check size={18} /> : <Clock size={16} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800, color: '#0F172A' }}>{titleCase(ev.label)}</div>
                  {ev.time && <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>{dateTime(ev.time)}</div>}
                </div>
              </div>
            );
          })}
        </div>

        {detail?.rider && (
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#64748B', letterSpacing: 0.5, marginBottom: 12 }}>ASSIGNED DELIVERY RIDER</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#FFF7ED', color: ORANGE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bike size={22} /></div>
              <div style={{ fontWeight: 800, color: '#0F172A' }}>{detail.rider}</div>
            </div>
            {detail.riderPhone && (
              <a href={`tel:${detail.riderPhone}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 13, borderRadius: 12, background: '#15803D', color: '#FFF', fontWeight: 800, textDecoration: 'none' }}>
                <Phone size={16} /> Call rider
              </a>
            )}
          </div>
        )}

        <div style={card}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <MapPin size={18} color={ORANGE} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 12, color: '#64748B' }}>Drop-off</div>
              <div style={{ fontWeight: 700, color: '#0F172A' }}>{selected.dropoff || '—'}</div>
            </div>
          </div>
          {selected.price > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #F1F5F9', paddingTop: 12 }}>
              <span style={{ fontWeight: 700, color: '#334155' }}>Delivery fee</span>
              <span style={{ fontWeight: 800, fontSize: 18, color: '#0F172A' }}>{naira(selected.price)}</span>
            </div>
          )}
        </div>

        {cancellable && (
          <button type="button" onClick={cancel} disabled={detailBusy} style={{ ...ghostButton, width: '100%', justifyContent: 'center', padding: 13, color: '#B91C1C', borderColor: '#FCA5A5' }}>
            <XCircle size={16} /> Cancel delivery
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {FILTERS.map(([value, text]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            style={{ padding: '7px 14px', borderRadius: 999, border: filter === value ? `1.5px solid ${ORANGE}` : '1px solid #CBD5E1', background: filter === value ? '#FFF4EC' : '#FFF', color: filter === value ? ORANGE : '#334155', fontWeight: 800, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {text}
          </button>
        ))}
      </div>

      {errorBox}

      {loading && items.length === 0 && <p style={{ color: '#64748B' }}>Loading deliveries…</p>}

      {!loading && items.length === 0 && !error && (
        <div style={{ textAlign: 'center', color: '#64748B', padding: 40 }}>
          <Package size={36} />
          <p>No logistics deliveries here yet.</p>
        </div>
      )}

      {items.map((o) => {
        const pill = pillFor(o.status);
        return (
          <div key={o.id} style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 17, fontWeight: 800, color: '#0F172A' }}>{o.trackingNumber || o.orderNumber || `Delivery #${o.id}`}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: pill.color, background: pill.bg, borderRadius: 999, padding: '3px 10px' }}>{pill.text}</span>
                </div>
                <div style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>
                  {dateTime(o.createdAt)}{o.dropoff ? ` • To: ${o.dropoff}` : ''}
                </div>
              </div>
              {o.price > 0 && (
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>Delivery fee</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: ORANGE }}>{naira(o.price)}</div>
                </div>
              )}
              <button type="button" onClick={() => openDetail(o)} disabled={detailBusy} style={{ padding: '10px 16px', borderRadius: 12, border: 'none', background: ORANGE, color: '#FFF', fontWeight: 700, cursor: 'pointer', boxShadow: '0 6px 16px rgba(255,107,0,0.25)' }}>
                Track Delivery
              </button>
            </div>
          </div>
        );
      })}

      {hasMore && (
        <button type="button" onClick={() => load(page + 1, false)} disabled={loading} style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #E2E8F0', background: '#FFF', fontWeight: 700, cursor: 'pointer' }}>
          {loading ? 'Loading…' : 'Load more'}
        </button>
      )}
    </div>
  );
}

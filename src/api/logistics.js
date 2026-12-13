/** Customer logistics endpoints (send-a-package). Backed by /v1/logistics/*. */
import { apiClient } from './client';

const unwrap = (res) => res?.data ?? res ?? null;
const listOf = (body, keys = []) => {
  if (Array.isArray(body)) return body;
  for (const key of keys) if (Array.isArray(body?.[key])) return body[key];
  if (Array.isArray(body?.data)) return body.data;
  return [];
};

/** Normalises an address search hit into { label, latitude, longitude }. */
export const adaptAddress = (a) => ({
  label: a.address ?? a.formatted_address ?? a.display_name ?? a.name ?? '',
  latitude: Number(a.latitude ?? a.lat),
  longitude: Number(a.longitude ?? a.lng ?? a.lon),
});

/** Normalises a vehicle into { type, name }. */
export const adaptVehicle = (v) => {
  const name = v.name ?? v.label ?? v.title ?? '';
  return {
    type: String(v.type ?? v.key ?? v.slug ?? name).toLowerCase(),
    name: name || String(v.type ?? 'Vehicle'),
  };
};

/** Normalises quote rows into { vehicleType, label, price, etaMinutes }. */
export const adaptQuotes = (body) => {
  const rows = listOf(body, ['quotes', 'options', 'vehicles']);
  return rows
    .map((q) => ({
      vehicleType: String(q.vehicle_type ?? q.vehicle ?? q.type ?? q.id ?? '').toLowerCase(),
      label: q.name ?? q.label ?? q.vehicle_name ?? null,
      price: Number(q.price ?? q.amount ?? q.total ?? q.fee ?? 0),
      etaMinutes: q.eta_minutes ?? q.estimated_minutes ?? null,
    }))
    .filter((q) => q.vehicleType && q.price > 0);
};

/** Normalises a tracking response: status, rider, ETA and timeline events. */
export const adaptTracking = (t = {}) => ({
  status: t.status ?? t.current_status ?? 'unknown',
  trackingNumber: t.tracking_number ?? t.trackingNumber ?? '',
  orderNumber: t.order_number ?? t.orderNumber ?? '',
  eta: t.eta ?? t.estimated_delivery ?? null,
  rider: t.rider?.name ?? t.assigned_rider?.name ?? null,
  riderPhone: t.rider?.phone ?? t.assigned_rider?.phone ?? null,
  events: listOf(t, ['events', 'timeline', 'history']).map((e) => ({
    label: e.status ?? e.title ?? e.message ?? '',
    time: e.created_at ?? e.time ?? null,
  })),
});

/** Normalises a delivery order for the history list. */
export const adaptOrder = (o) => {
  const status = String(o.status ?? 'unknown');
  return {
    id: o.id,
    trackingNumber: o.tracking_number ?? o.trackingNumber ?? '',
    orderNumber: o.order_number ?? o.orderNumber ?? '',
    status,
    createdAt: o.created_at ?? o.createdAt ?? null,
    price: Number(o.price ?? o.amount ?? o.total ?? o.payment_amount ?? 0),
    pickup: o.pickup?.address ?? o.pickup_address ?? '',
    dropoff: o.dropoff?.address ?? o.dropoff_address ?? '',
    cancellable: !/deliver|complete|cancel|fail/i.test(status),
  };
};

export const logisticsApi = {
  /** Package categories and sizes offered by the server. */
  async getOptions() {
    const res = await apiClient.get('/logistics/options');
    return unwrap(res) || {};
  },

  async getVehicles() {
    const res = await apiClient.get('/logistics/vehicles');
    return listOf(unwrap(res), ['vehicles']).map(adaptVehicle);
  },

  async searchAddresses(query) {
    const res = await apiClient.get('/logistics/addresses/search', { query });
    return listOf(unwrap(res), ['addresses', 'results']).map(adaptAddress).filter((a) => a.label);
  },

  /** POST /logistics/quote. Pass coordinates for pickup, dropoff, and the package weight. */
  async getQuote({ pickup, dropoff, weightKg }) {
    const res = await apiClient.post('/logistics/quote', {
      pickup: { latitude: pickup.latitude, longitude: pickup.longitude },
      dropoff: { latitude: dropoff.latitude, longitude: dropoff.longitude },
      package: { weight_kg: weightKg },
    });
    return adaptQuotes(unwrap(res));
  },

  /** POST /logistics/orders. Payment is taken from the Gada wallet. */
  async createOrder(payload) {
    const res = await apiClient.post('/logistics/orders', payload);
    return unwrap(res) || {};
  },

  /** Paginated delivery history. status: all | active | completed | cancelled. */
  async listOrders({ status = 'all', perPage = 20, page = 1 } = {}) {
    const res = await apiClient.get('/logistics/orders', { status, per_page: perPage, page });
    const body = res?.data ?? res ?? {};
    return {
      items: listOf(body, ['orders']).map(adaptOrder),
      hasMore: !!(body?.next_page_url || body?.links?.next),
    };
  },

  async getOrder(orderId) {
    const res = await apiClient.get(`/logistics/orders/${orderId}`);
    return unwrap(res);
  },

  /** Public lookup by tracking number or order number. */
  async trackPackage(number) {
    const res = await apiClient.get(`/logistics/track/${encodeURIComponent(number)}`, undefined, { auth: false });
    return adaptTracking(unwrap(res) || {});
  },

  /** Authenticated live tracking (rider position, timeline, support contact). */
  async trackOrder(orderId) {
    const res = await apiClient.get(`/logistics/orders/${orderId}/track`);
    return adaptTracking(unwrap(res) || {});
  },

  async cancelOrder(orderId) {
    const res = await apiClient.post(`/logistics/orders/${orderId}/cancel`, {});
    return unwrap(res);
  },
};

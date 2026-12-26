import React, { useEffect, useState } from 'react';
import {
  X, MapPin, Wallet, CreditCard, Plus, UserCheck, ShieldCheck,
  Lock, Loader2, CheckCircle2, AlertCircle,
} from 'lucide-react';
import { marketplaceApi } from '../api/marketplace';
import { locationService } from '../services/locationService';
import { walletApi } from '../api/wallet';
import { paymentsApi } from '../api/payments';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const BRAND = '#FF6B00';
const MIN_CARD_CHARGE = 100;          // smallest amount the card gateway accepts
const PENDING_CARD_KEY = 'gada_pending_card';
const ADDRESS_LABELS = ['Home', 'Office', 'Other'];

const naira = (n) =>
  `₦${Number(n || 0).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sectionTitle = { fontSize: 14, fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: 12 };

const optionStyle = (selected, disabled) => ({
  width: '100%',
  padding: '14px 16px',
  borderRadius: 14,
  border: selected ? `2px solid ${BRAND}` : '1px solid #E2E8F0',
  background: selected ? '#FFF8F4' : '#FFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  textAlign: 'left',
  fontFamily: 'inherit',
  opacity: disabled ? 0.55 : 1,
  cursor: disabled ? 'not-allowed' : 'pointer',
});

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 10,
  border: '1px solid #CBD5E1',
  fontSize: 13,
  boxSizing: 'border-box',
  fontFamily: 'inherit',
};

const IconBadge = ({ bg, color, children }) => (
  <div style={{ width: 36, height: 36, borderRadius: 10, background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    {children}
  </div>
);

const SummaryRow = ({ label, value, muted, strong }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: muted ? '#16A34A' : '#64748B', fontSize: strong ? 16 : 13, fontWeight: strong ? 900 : 500 }}>
    <span>{label}</span>
    <span style={{ fontWeight: 700, color: strong ? BRAND : '#0F172A' }}>{value}</span>
  </div>
);

export default function CheckoutModal({ isOpen, onClose, onOpenAuth, onConfirmOrder }) {
  const { currentUser, addAddress } = useAuth();
  const { cartItems, vendorGroups, summary, reloadCart } = useCart();

  const userId = currentUser?.id;
  const addressList = currentUser?.addresses;
  const addresses = addressList || [];
  const total = Number(summary?.total || 0);

  const [balance, setBalance] = useState(null);          // null while loading
  const [cards, setCards] = useState([]);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('wallet'); // 'wallet' | 'card'
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddressLabel, setNewAddressLabel] = useState('Home');
  const [newAddressText, setNewAddressText] = useState('');
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [status, setStatus] = useState(null);             // null | 'checking' | 'charging' | 'placing'
  const [error, setError] = useState('');

  // Rider tip: temporarily disabled. Restore these lines to bring it back.
  // const [riderTip, setRiderTip] = useState(300);

  const walletCovers = balance !== null && balance >= total;
  const shortfall = balance === null ? 0 : Math.max(0, total - balance);
  const cardCharge = Math.max(MIN_CARD_CHARGE, Math.ceil(shortfall));
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || null;
  const selectedCard = cards.find((c) => c.id === selectedCardId) || null;
  const isBusy = status !== null;
  const showAddressForm = isAddingAddress || (!!currentUser && addresses.length === 0);

  // Load wallet balance and saved cards each time checkout opens.
  useEffect(() => {
    if (!isOpen || !userId) return undefined;
    let cancelled = false;
    setError('');
    setBalance(null);
    Promise.all([walletApi.getBalance(), paymentsApi.listCards().catch(() => [])])
      .then(([bal, list]) => {
        if (cancelled) return;
        setBalance(bal);
        setCards(list);
        setSelectedCardId((list.find((c) => c.isDefault) || list[0])?.id ?? null);
      })
      .catch((err) => {
        if (cancelled) return;
        setBalance(0);
        setError(err.message || 'We could not load your wallet. Please try again.');
      });
    return () => { cancelled = true; };
  }, [isOpen, userId]);

  // Default to the delivery address marked as default (or the first one).
  useEffect(() => {
    if (!isOpen || selectedAddressId || addresses.length === 0) return;
    setSelectedAddressId((addresses.find((a) => a.isDefault) || addresses[0]).id);
  }, [isOpen, addressList, selectedAddressId]);

  // Pick the payment method that fits the order: wallet if it covers the total, otherwise card.
  useEffect(() => {
    if (balance === null) return;
    setPaymentMethod(walletCovers ? 'wallet' : 'card');
  }, [balance, walletCovers, total]);

  if (!isOpen) return null;

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    const text = newAddressText.trim();
    if (!text) return;
    setIsSavingAddress(true);
    setError('');
    try {
      await addAddress({ label: newAddressLabel, address: text, isDefault: true });
      setIsAddingAddress(false);
      setNewAddressText('');
      setSelectedAddressId(null); // the effect above selects the new default address
    } catch (err) {
      setError(err.message || 'We could not save this address.');
    } finally {
      setIsSavingAddress(false);
    }
  };

  const handleAddCard = async () => {
    setError('');
    try {
      const { url, reference } = await paymentsApi.startAddCard();
      if (!url) throw new Error('Could not start card set-up. Please try again.');
      if (reference) sessionStorage.setItem(PENDING_CARD_KEY, reference);
      window.location.href = url;
    } catch (err) {
      setError(err.message || 'Could not add a card right now.');
    }
  };

  // Charges the shortfall to the saved card, then waits for the wallet to reflect it.
  const fundWalletFromCard = async () => {
    await paymentsApi.chargeCard(selectedCardId, cardCharge);
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const latest = await walletApi.getBalance();
      setBalance(latest);
      if (latest >= total) return;
      await sleep(2000);
    }
    throw new Error('Your card payment is still processing. Please try again in a moment.');
  };

  const handlePay = async () => {
    setError('');
    if (!currentUser) {
      onOpenAuth('register', 'Please sign in to complete checkout.');
      return;
    }
    if (!selectedAddress) {
      setError('Choose a delivery address to continue.');
      return;
    }
    if (paymentMethod === 'card' && !selectedCard) {
      setError('Select a saved card to continue.');
      return;
    }

    try {
      setStatus('checking');
      const liveVendors = await marketplaceApi.assertVendorsOpen(vendorGroups.map((g) => g.vendorId));

      if (paymentMethod === 'card') {
        setStatus('charging');
        await fundWalletFromCard();
      }

      setStatus('placing');
      const res = await marketplaceApi.checkout({
        deliveryAddress: selectedAddress.address,
        deliveryLatitude: selectedAddress.latitude != null ? Number(selectedAddress.latitude) : undefined,
        deliveryLongitude: selectedAddress.longitude != null ? Number(selectedAddress.longitude) : undefined,
        notes: deliveryNotes.trim() || undefined,
      });
      await reloadCart();

      onConfirmOrder({
        paymentMethod: 'wallet', // every order is settled from the Gada wallet
        paymentReference: res.payment_reference,
        orders: res.orders || [],
        // Per store: its own preparation time (from the server) and the delivery
        // time for the distance from the store to the customer's address.
        storeTimes: (liveVendors || []).map((v) => {
          const coords = [v.lat, v.lng, selectedAddress.latitude, selectedAddress.longitude].map((n) => (n == null || n === '' ? NaN : Number(n)));
          const km = coords.every(Number.isFinite) ? locationService.getDistanceKm(...coords) : null;
          return {
            name: v.name,
            prepTime: v.prepTime,
            distanceKm: km,
            deliveryTime: km != null ? locationService.estimateDeliveryTime(km) : null,
          };
        }),
        address: selectedAddress.address,
        deliveryNotes: deliveryNotes.trim(),
        totalPaid: res.amount != null ? Number(res.amount) : total, // the amount the server charged
        // riderTip, // Rider tip is disabled for now.
        customerName: currentUser?.name || 'Customer',
        customerPhone: currentUser?.phone || '',
        vendorGroups,
      });
    } catch (err) {
      setError(err.message || 'Checkout failed. Please try again.');
    } finally {
      setStatus(null);
    }
  };

  const buttonLabel = {
    checking: 'Checking merchant availability…',
    charging: 'Charging your card…',
    placing: 'Placing your order…',
  }[status] || (paymentMethod === 'card'
    ? `Pay ${naira(total)} and place order`
    : `Place order · ${naira(total)}`);

  const payDisabled =
    isBusy ||
    !currentUser ||
    balance === null ||
    !selectedAddress ||
    (paymentMethod === 'wallet' && !walletCovers) ||
    (paymentMethod === 'card' && (!selectedCard || walletCovers));

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1200 }}>
      <div
        className="modal-card checkout-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        style={{
          maxWidth: 560,
          width: '92%',
          borderRadius: 24,
          padding: 0,
          overflow: 'hidden',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
        }}
      >
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FFF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <IconBadge bg="#FFF4EC" color={BRAND}><ShieldCheck size={20} /></IconBadge>
            <div>
              <h2 id="checkout-title" style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', margin: 0 }}>Checkout</h2>
              <p style={{ fontSize: 12, color: '#64748B', margin: 0 }}>
                {vendorGroups.length} {vendorGroups.length === 1 ? 'merchant' : 'merchants'} · {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            style={{ width: 32, height: 32, borderRadius: '50%', background: '#F1F5F9', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Guest notice */}
        {!currentUser && (
          <div style={{ background: '#FFF4EC', padding: '14px 24px', borderBottom: '1px solid #FFD8BE', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#9A3412', fontWeight: 600 }}>
              <UserCheck size={18} />
              <span>Sign in to continue with checkout.</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('register', 'Sign in to save your address and complete your order.')}
              style={{ padding: '6px 14px', borderRadius: 10, background: BRAND, color: '#FFF', border: 'none', fontSize: 12, fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' }}
            >
              Sign in
            </button>
          </div>
        )}

        {/* Body */}
        <div style={{ overflowY: 'auto', flex: 1, padding: 24 }}>
          {/* 1. Delivery address */}
          <section style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ ...sectionTitle, marginBottom: 0 }}>1. Delivery address</span>
              {currentUser && !showAddressForm && (
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(true)}
                  style={{ background: 'none', border: 'none', color: '#0B4FD8', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
                >
                  <Plus size={14} /> Add new address
                </button>
              )}
            </div>

            {showAddressForm && currentUser ? (
              <form onSubmit={handleSaveAddress} style={{ background: '#F8FAFC', padding: 16, borderRadius: 14, border: '1px solid #CBD5E1' }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  {ADDRESS_LABELS.map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setNewAddressLabel(lbl)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 8,
                        border: newAddressLabel === lbl ? '1px solid #0B4FD8' : '1px solid #E2E8F0',
                        background: newAddressLabel === lbl ? '#EFF6FF' : '#FFF',
                        color: newAddressLabel === lbl ? '#0B4FD8' : '#64748B',
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Street, house number, area, city"
                  value={newAddressText}
                  onChange={(e) => setNewAddressText(e.target.value)}
                  style={{ ...inputStyle, marginBottom: 10 }}
                />
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                  {addresses.length > 0 && (
                    <button type="button" onClick={() => setIsAddingAddress(false)} style={{ padding: '6px 12px', borderRadius: 8, border: '1px solid #CBD5E1', background: '#FFF', fontSize: 12, cursor: 'pointer' }}>
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isSavingAddress}
                    style={{ padding: '6px 14px', borderRadius: 8, border: 'none', background: '#0B4FD8', color: '#FFF', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                  >
                    {isSavingAddress ? 'Saving…' : 'Save address'}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {addresses.map((addr) => {
                  const isSelected = selectedAddressId === addr.id;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => setSelectedAddressId(addr.id)}
                      style={{ ...optionStyle(isSelected, false), padding: '12px 14px' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <MapPin size={16} color={isSelected ? BRAND : '#64748B'} />
                        <span style={{ minWidth: 0 }}>
                          <span style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{addr.label}</span>
                          <span style={{ display: 'block', fontSize: 12, color: '#64748B' }}>{addr.address}</span>
                        </span>
                      </span>
                      {isSelected && <CheckCircle2 size={16} color={BRAND} />}
                    </button>
                  );
                })}
              </div>
            )}

            <input
              type="text"
              placeholder="Note for the rider (optional), e.g. gate 2, call on arrival"
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              maxLength={250}
              style={{ ...inputStyle, marginTop: 12, padding: '10px 14px', borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 12 }}
            />
          </section>

          {/* 2. Payment method: wallet or card only */}
          <section style={{ marginBottom: 24 }}>
            <span style={sectionTitle}>2. Payment method</span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Gada Wallet */}
              <button
                type="button"
                disabled={balance === null || !walletCovers}
                onClick={() => setPaymentMethod('wallet')}
                style={optionStyle(paymentMethod === 'wallet', balance === null || !walletCovers)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <IconBadge bg="#DCFCE7" color="#16A34A"><Wallet size={18} /></IconBadge>
                  <span>
                    <span style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#0F172A' }}>Gada Wallet</span>
                    <span style={{ display: 'block', fontSize: 12, fontWeight: 600, color: walletCovers ? '#16A34A' : '#64748B' }}>
                      {balance === null
                        ? 'Loading balance…'
                        : walletCovers
                          ? `Balance ${naira(balance)} · covers this order`
                          : `Balance ${naira(balance)} · ${naira(shortfall)} short`}
                    </span>
                  </span>
                </span>
                {paymentMethod === 'wallet' && walletCovers && <CheckCircle2 size={18} color={BRAND} />}
              </button>

              {/* Saved card */}
              <button
                type="button"
                disabled={balance === null || walletCovers}
                onClick={() => setPaymentMethod('card')}
                style={optionStyle(paymentMethod === 'card', balance === null || walletCovers)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <IconBadge bg="#EFF6FF" color="#0B4FD8"><CreditCard size={18} /></IconBadge>
                  <span>
                    <span style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#0F172A' }}>Debit or credit card</span>
                    <span style={{ display: 'block', fontSize: 12, color: '#64748B' }}>
                      {walletCovers
                        ? 'Not needed, your wallet covers this order'
                        : cards.length > 0
                          ? `Pay the ${naira(cardCharge)} difference from a saved card`
                          : 'Add a card to pay the difference'}
                    </span>
                  </span>
                </span>
                {paymentMethod === 'card' && !walletCovers && <CheckCircle2 size={18} color={BRAND} />}
              </button>
            </div>

            {/* Card picker, shown when paying by card */}
            {paymentMethod === 'card' && !walletCovers && balance !== null && (
              <div style={{ marginTop: 12, background: '#F8FAFC', borderRadius: 14, border: '1px solid #E2E8F0', padding: 12 }}>
                {cards.length === 0 ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>You have no saved cards yet.</span>
                    <button type="button" onClick={handleAddCard} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#0B4FD8', color: '#FFF', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                      Add card
                    </button>
                  </div>
                ) : (
                  <>
                    {cards.map((card) => {
                      const isSelected = selectedCardId === card.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => setSelectedCardId(card.id)}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: '10px 12px',
                            borderRadius: 10,
                            border: isSelected ? `1.5px solid ${BRAND}` : '1px solid #E2E8F0',
                            background: '#FFF',
                            marginBottom: 8,
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontFamily: 'inherit',
                          }}
                        >
                          <CreditCard size={16} color="#64748B" />
                          <span style={{ flex: 1, fontSize: 13, fontWeight: 700, color: '#0F172A' }}>{card.label}</span>
                          {card.isDefault && <span style={{ fontSize: 10, background: '#DCFCE7', color: '#15803D', borderRadius: 6, padding: '2px 6px', fontWeight: 700 }}>Default</span>}
                          {isSelected && <CheckCircle2 size={16} color={BRAND} />}
                        </button>
                      );
                    })}
                    <button type="button" onClick={handleAddCard} style={{ background: 'none', border: 'none', color: '#0B4FD8', fontSize: 12, fontWeight: 700, cursor: 'pointer', padding: 0 }}>
                      + Use a different card
                    </button>
                  </>
                )}
              </div>
            )}
          </section>

          {/* Order summary */}
          <section style={{ background: '#FFF', borderRadius: 14, border: '1px solid #E2E8F0', padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SummaryRow label={`Items subtotal (${cartItems.length})`} value={naira(summary?.subtotal)} />
            <SummaryRow label="Delivery" value={naira(summary?.deliveryFee)} />
            <SummaryRow label="Marketplace handling and tech fee" value={naira(summary?.serviceFee)} />
            {Number(summary?.discountAmount || 0) > 0 && (
              <SummaryRow label="Discount" value={`-${naira(summary.discountAmount)}`} muted />
            )}
            {/* Rider tip: temporarily disabled.
            <SummaryRow label="Rider tip" value={naira(riderTip)} />
            */}
            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: 10, marginTop: 2 }}>
              <SummaryRow label="Total" value={naira(total)} strong />
            </div>
          </section>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #E2E8F0', background: '#FFF' }}>
          {error && (
            <div role="alert" style={{ display: 'flex', alignItems: 'flex-start', gap: 8, background: '#FEF2F2', color: '#B91C1C', borderRadius: 10, padding: '10px 12px', fontSize: 12, fontWeight: 600, marginBottom: 12 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}
          <button
            type="button"
            onClick={handlePay}
            disabled={payDisabled}
            style={{
              width: '100%',
              padding: 14,
              borderRadius: 16,
              border: 'none',
              background: payDisabled ? '#94A3B8' : `linear-gradient(135deg, ${BRAND} 0%, #FF8533 100%)`,
              color: '#FFF',
              fontSize: 15,
              fontWeight: 800,
              cursor: payDisabled ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: payDisabled ? 'none' : '0 8px 20px rgba(255, 107, 0, 0.3)',
            }}
          >
            {isBusy ? <Loader2 size={18} className="animate-spin" /> : <Lock size={16} />}
            <span>{buttonLabel}</span>
          </button>
          <p style={{ textAlign: 'center', fontSize: 11, color: '#94A3B8', margin: '10px 0 0' }}>
            Payments are processed securely. Orders are paid from your Gada wallet.
          </p>
        </div>
      </div>
    </div>
  );
}

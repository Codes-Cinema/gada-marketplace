import { getDefaultAddressId, setDefaultAddressId } from './services/defaultAddress';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ItemGroupsLanding from './components/ItemGroupsLanding';
import VendorPage from './components/VendorPage';
import ItemModal from './components/ItemModal';
import ComingSoon from './components/ComingSoon';
import LogisticsModal from './components/LogisticsModal';
import FaqButton from './components/FaqButton';
import FaqModal from './components/FaqModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import TrackOrderPage from './components/TrackOrderPage';
import UserProfilePage from './components/UserProfilePage';
import AuthModal from './components/AuthModal';
import LocationModal from './components/LocationModal';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import CookieSettingsModal from './components/CookieSettingsModal';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import CartPage from './components/CartPage';
import NotificationsPage from './components/NotificationsPage';
import CategoryStoresPage, { CATEGORY_STORE_TYPES } from './components/CategoryStoresPage';
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import { locationService } from './services/locationService';
import { vendorApi, catalogApi } from './api';
import { marketplaceApi } from './api/marketplace';
import { apiClient } from './api/client';

export default function App() {
  const { currentUser, logout, updateProfile } = useAuth();
  const { cartItems, cartCount, addToCart, clearCart } = useCart();

  const [activeTab, setActiveTab] = useState('home');
  // Which profile tab to open (orders, wallet, addresses, settings); n remounts the page so a repeat click still switches.
  const [profileNav, setProfileNav] = useState({ tab: 'orders', n: 0 });
  const [isLogisticsOpen, setIsLogisticsOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [logisticsStart, setLogisticsStart] = useState('home');
  const openLogistics = (view = 'home') => { setLogisticsStart(view); setIsLogisticsOpen(true); };
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Guest browsing: visitors can see stores and menus before signing in, if the
  // server allows it. We check once; until the server opens the store list to
  // guests, the site falls back to asking visitors to sign in.
  const [guestCanBrowse, setGuestCanBrowse] = useState(false);
  const [guestBrowsing, setGuestBrowsing] = useState(false);
  // Homepage category page (food, pharmacy, market-run, groceries). Guests can open
  // stores; a store the server would not show them, or an item they tried to add,
  // is picked up again once they sign in.
  const [categoryGroup, setCategoryGroup] = useState('food');
  const [pendingStore, setPendingStore] = useState(null);
  const [pendingItem, setPendingItem] = useState(null);
  useEffect(() => {
    if (currentUser || apiClient.getToken()) return;
    let alive = true;
    apiClient.get('/marketplace/vendors', undefined, { auth: false })
      .then(() => { if (alive) setGuestCanBrowse(true); })
      .catch(() => { if (alive) setGuestCanBrowse(false); });
    return () => { alive = false; };
  }, [currentUser]);
  useEffect(() => { if (currentUser) setGuestBrowsing(false); }, [currentUser]);

  // Modals
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalDoc, setLegalModalDoc] = useState('terms');
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authPromptMessage, setAuthPromptMessage] = useState('');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Orders State
  const [currentOrder, setCurrentOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Location State
  const [currentLocation, setCurrentLocation] = useState(() => locationService.getCurrentLocation());

  // Saved delivery addresses shown in the location picker. Addresses without map coordinates can't be selected.
  const savedAddresses = (currentUser?.addresses || []).map(a => {
    const hasCoords = a.latitude != null && a.longitude != null && a.latitude !== '' && a.longitude !== '';
    const label = a.label || 'My address';
    return {
      id: String(a.id),
      label,
      address: a.address || '',
      hasCoords,
      location: {
        id: `addr-${a.id}`,
        name: label,
        shortName: label,
        area: 'Your delivery address',
        description: a.address || '',
        lat: Number(a.latitude),
        lng: Number(a.longitude),
        isGPS: false
      }
    };
  });
  const [defaultTick, setDefaultTick] = useState(0);
  const defaultAddressId = getDefaultAddressId(currentUser?.id);

  const handleSetDefaultAddress = (addressId) => {
    setDefaultAddressId(currentUser?.id, addressId);
    setDefaultTick(t => t + 1);
    const chosen = savedAddresses.find(a => a.id === String(addressId));
    if (chosen?.hasCoords) {
      setCurrentLocation(chosen.location);
      locationService.setCurrentLocation(chosen.location);
    }
  };

  // Apply the saved default when the customer signs in.
  useEffect(() => {
    const chosen = savedAddresses.find(a => a.id === defaultAddressId && a.hasCoords);
    if (chosen) {
      setCurrentLocation(chosen.location);
      locationService.setCurrentLocation(chosen.location);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?.id, defaultTick]);

  // Auto GPS Location
  useEffect(() => {
    if (!locationService.hasAutoRequestedGPS()) {
      locationService.detectGPSLocation()
        .then((detected) => {
          setCurrentLocation(detected);
        })
        .catch(() => {
          locationService.setAutoRequestedGPS();
        });
    }
  }, []);

  // Access device location and display what's in that area when a user logs in
  const syncDeviceLocation = async () => {
    try {
      showToast('📍 Accessing device location to show items in your area...');
      const detected = await locationService.detectGPSLocation();
      setCurrentLocation(detected);
      locationService.setCurrentLocation(detected);
      showToast(`📍 Location detected: ${detected.name}. Showing stores & items in your area!`);
    } catch (err) {
      console.warn('Device location access on login:', err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      syncDeviceLocation();
    }
  }, [currentUser]);

  // Loads a store by its slug or id: the store details and its live menu.
  const loadVendor = async (key) => {
    const stillWanted = () => decodeURIComponent(window.location.hash.replace('#store-', '')) === key;
    try {
      let id = key;
      const list = await marketplaceApi.getVendors().catch(() => []);
      const match = list.find((v) => v.slug === key || v.id === key);
      if (match) {
        id = match.id;
        if (stillWanted()) setSelectedVendor((cur) => (cur && cur.id === match.id ? cur : match));
      }
      const full = await vendorApi.getVendorBySlug(id, locationService.getCurrentLocation());
      if (!stillWanted()) return;
      setSelectedVendor(full);
      document.title = `${full.name} | Gada Marketplace`;
    } catch (err) {
      if (!stillWanted()) return;
      setSelectedVendor(null);
      setActiveTab('home');
      window.location.hash = '';
      if (!apiClient.getToken()) {
        handleOpenAuth('login', 'Sign in or create an account to see this store and its menu.');
        setPendingStore({ slug: key });
      } else {
        showToast('We could not open that store. It may no longer be on Gada.');
      }
    }
  };

  // Sync URL hash routing (e.g. #store-mama-put, #orders-GADA-8291)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('store-')) {
        // Real store from the server (shared links and clicks alike), with its menu.
        const key = decodeURIComponent(hash.replace('store-', ''));
        setActiveTab('vendor');
        loadVendor(key);
      } else if (hash.startsWith('orders-')) {
        const orderId = hash.replace('orders-', '');
        // The track page loads the live order itself from its id.
        setCurrentOrder({ id: orderId });
        setActiveTab('track-order');
        document.title = `Track Order #${orderId} | Gada Marketplace`;
      } else if (hash.startsWith('category-') && CATEGORY_STORE_TYPES[hash.replace('category-', '')]) {
        const id = hash.replace('category-', '');
        setCategoryGroup(id);
        setSelectedVendor(null);
        setActiveTab('category');
        document.title = `${CATEGORY_STORE_TYPES[id].title} stores | Gada Marketplace`;
      } else if (hash === 'market-run') {
        setActiveTab('market-run');
        document.title = 'Market Run Errand Service | Gada Marketplace';
      } else if (hash === 'profile') {
        setActiveTab('profile');
      } else if (hash === 'cart') {
        setActiveTab('cart');
        document.title = 'Shopping Cart | Gada Marketplace';
      } else {
        // Browser back from a category page returns to the homepage.
        setActiveTab((t) => (t === 'category' ? 'home' : t));
        document.title = 'Gada Marketplace - Hyperlocal Food & Grocery Network';
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleSelectLocation = (loc, message) => {
    setCurrentLocation(loc);
    locationService.setCurrentLocation(loc);
    showToast(message || `Location set to ${loc.name}. Items re-sorted! 📍`);
  };

  const handleOpenAuth = (mode = 'login', message = '') => {
    setPendingStore(null);
    setPendingItem(null);
    setAuthMode(mode);
    setAuthPromptMessage(message);
    setIsAuthModalOpen(true);
  };

  const openStore = (vendor) => {
    setSelectedVendor(vendor);
    setActiveTab('vendor');
    window.location.hash = `store-${vendor.slug || vendor.id}`;
    window.scrollTo(0, 0);
  };

  // Anyone can open a store from a category page; sign-in is asked for when they add an item.
  const handleCategoryStoreClick = (vendor) => openStore(vendor);

  const handleOpenLegal = (doc = 'terms') => {
    setLegalModalDoc(doc);
    setIsLegalModalOpen(true);
  };

  // Vendors register on the business portal.
  const handleOpenPartner = () => {
    window.open('https://business.gadaride.com/', '_blank', 'noopener,noreferrer');
  };

  // Guests can look around; signing in is needed from the cart onwards.
  // After a guest signs in, add the item they were trying to order.
  useEffect(() => {
    if (!currentUser || !pendingItem) return;
    const item = pendingItem;
    setPendingItem(null);
    addToCart(item).then((added) => { if (added) showToast(`Added "${item.name}" to your cart`); });
  }, [currentUser, pendingItem]);

  const handleAddToCart = async (item) => {
    if (!currentUser) {
      handleOpenAuth('register', `Sign in or create an account to order "${item.name}".`);
      setPendingItem(item);
      return;
    }
    const added = await addToCart(item);
    if (added) showToast(`Added "${item.name}" to your cart`);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    if (!currentUser) {
      handleOpenAuth('register', 'Please create an account or sign in to complete checkout.');
    } else {
      setIsCheckoutOpen(true);
    }
  };

  // Called after the server has placed and paid the order: show the real order(s) it returned.
  const handleConfirmOrder = (orderDetails) => {
    const orders = Array.isArray(orderDetails.orders) ? orderDetails.orders : [];
    const first = orders[0] || null;
    const numbers = orders.map((o) => o.order_number || o.orderNumber || o.id).filter(Boolean);
    const confirmed = {
      id: first?.id ?? null,
      orderNumber: numbers.join(', ') || null,
      orders,
      customerName: orderDetails.customerName,
      customerPhone: orderDetails.customerPhone,
      items: cartItems,
      total: orderDetails.totalPaid,
      address: orderDetails.address,
      deliveryNotes: orderDetails.deliveryNotes,
      paymentMethod: orderDetails.paymentMethod,
      paymentReference: orderDetails.paymentReference,
      storeTimes: orderDetails.storeTimes || [],
    };

    setConfirmedOrder(confirmed);
    if (first?.id) setCurrentOrder({ id: first.id });
    clearCart();
    setIsCheckoutOpen(false);
    setIsConfirmationOpen(true);
    showToast(numbers.length > 1
      ? `${numbers.length} orders placed: #${numbers.join(', #')}`
      : numbers.length ? `Order #${numbers[0]} placed` : 'Order placed');
  };


  return (
    <div className="app-viewport" style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'home') {
            setSelectedVendor(null);
            setGuestBrowsing(false);
            window.location.hash = '';
          }
        }}
        onOpenProfile={(tab) => {
          setProfileNav((prev) => ({ tab, n: prev.n + 1 }));
          setActiveTab('profile');
          window.location.hash = 'profile';
        }}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={() => {
          logout();
          showToast('Signed out successfully.');
          if (activeTab === 'profile') setActiveTab('home');
        }}
        currentLocation={currentLocation}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#0F172A',
            color: '#FFF',
            padding: '14px 22px',
            borderRadius: '16px',
            fontSize: '14px',
            fontWeight: '700',
            boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
            zIndex: 3000,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Routed Views */}
      {activeTab === 'home' && !selectedVendor && (
        !currentUser && !guestBrowsing ? (
          <ItemGroupsLanding
            guestCanBrowse={guestCanBrowse}
            onBrowseStores={() => setGuestBrowsing(true)}
            onOpenFaq={() => setIsFaqOpen(true)}
            onOpenLogistics={() => openLogistics('book')}
            currentLocation={currentLocation}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onOpenAuth={handleOpenAuth}
            onOpenLocationModal={() => setIsLocationModalOpen(true)}
            onOpenPartnerRegistration={handleOpenPartner}
            onSelectGroup={(group) => {
              window.location.hash = `category-${group.id}`;
              window.scrollTo(0, 0);
            }}
          />
        ) : (
          <HomePage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectItem={(item) => setSelectedItem(item)}
            onSelectVendor={handleCategoryStoreClick}
            onNavigateToMarketRun={() => {
              setActiveTab('market-run');
              window.location.hash = 'market-run';
            }}
            onNavigateToLogistics={() => openLogistics('home')}
            onAddToCart={handleAddToCart}
            currentLocation={currentLocation}
            onSelectLocation={handleSelectLocation}
            onOpenLocationModal={() => setIsLocationModalOpen(true)}
          />
        )
      )}

      {activeTab === 'vendor' && selectedVendor && (
        <VendorPage
          vendor={selectedVendor}
          onBack={() => {
            setSelectedVendor(null);
            setActiveTab('home');
            window.location.hash = '';
          }}
          onSelectItem={(item) => setSelectedItem(item)}
          onAddToCart={handleAddToCart}
          cartItems={cartItems}
        />
      )}

      <LogisticsModal
        isOpen={isLogisticsOpen}
        initialView={logisticsStart}
        onClose={() => setIsLogisticsOpen(false)}
        onOpenAuth={handleOpenAuth}
      />

      <FaqButton hidden={isFaqOpen || isLogisticsOpen} onClick={() => setIsFaqOpen(true)} />
      <FaqModal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />

      {activeTab === 'category' && (
        <CategoryStoresPage
          groupId={categoryGroup}
          currentUser={currentUser}
          currentLocation={currentLocation}
          onBack={() => {
            setActiveTab('home');
            window.location.hash = '';
            window.scrollTo(0, 0);
          }}
          onOpenStore={handleCategoryStoreClick}
          onOpenAuth={handleOpenAuth}
          onOpenLocationModal={() => setIsLocationModalOpen(true)}
        />
      )}

      {activeTab === 'market-run' && (
        <ComingSoon
          title="Market Run Errand Service"
          onBack={() => {
            setActiveTab('home');
            window.location.hash = '';
          }}
        />
      )}

      {activeTab === 'track-order' && (
        <TrackOrderPage
          order={currentOrder}
          onBack={() => {
            setActiveTab('home');
            window.location.hash = '';
          }}
        />
      )}

      {activeTab === 'profile' && (
        <UserProfilePage
          key={profileNav.n}
          initialTab={profileNav.tab}
          currentUser={currentUser}
          onOpenAuth={handleOpenAuth}
          onLogout={() => {
            logout();
            showToast('Signed out successfully.');
            setActiveTab('home');
          }}
          onUpdateUser={updateProfile}
          onTrackOrder={(order) => {
            setCurrentOrder(order);
            setActiveTab('track-order');
            window.location.hash = `orders-${order.id}`;
          }}
        />
      )}

      {activeTab === 'cart' && (
        <CartPage />
      )}

      {activeTab === 'notifications' && (
        <NotificationsPage onBack={() => setActiveTab('home')} />
      )}

      {/* Footer */}
      <Footer
        onOpenLegal={handleOpenLegal}
        onOpenCookieSettings={() => setIsCookieSettingsOpen(true)}
        onOpenPartnerRegistration={handleOpenPartner}
      />

      {/* Product Detail Page (PDP) Modal */}
      {selectedItem && (
        <ItemModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={handleAddToCart}
          currentLocation={currentLocation}
          onSelectVendor={(vendor) => {
            setSelectedVendor(vendor);
            setActiveTab('vendor');
            window.location.hash = `store-${vendor.slug || vendor.id}`;
          }}
          onSelectItem={(item) => setSelectedItem(item)}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Multi-Vendor Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOpenAuth={handleOpenAuth}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* Order Confirmation Receipt Modal */}
      <OrderConfirmationModal
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        order={confirmedOrder}
        onTrackOrder={(order) => {
          setIsConfirmationOpen(false);
          if (!order?.id) {
            // No order id came back: the order is still listed in My Orders.
            setActiveTab('profile');
            window.location.hash = 'profile';
            return;
          }
          setCurrentOrder({ id: order.id });
          setActiveTab('track-order');
          window.location.hash = `orders-${order.id}`;
        }}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
        message={authPromptMessage}
        onSuccess={async (user, welcomeMsg) => {
          showToast(welcomeMsg || `Welcome, ${user.name}! 👋`);
          if (pendingStore) {
            window.location.hash = `store-${pendingStore.slug || pendingStore.id}`;
            setPendingStore(null);
          }

          await syncDeviceLocation();
        }}
      />

      {/* Location Selector Modal */}
      <LocationModal
        savedAddresses={savedAddresses}
        defaultAddressId={defaultAddressId}
        onSetDefaultAddress={handleSetDefaultAddress}
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        currentLocation={currentLocation}
        onSelectLocation={handleSelectLocation}
      />

      {/* Legal & Compliance Modal */}
      <LegalModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialDocument={legalModalDoc}
      />

      {/* Cookie Preferences Modal */}
      <CookieSettingsModal
        isOpen={isCookieSettingsOpen}
        onClose={() => setIsCookieSettingsOpen(false)}
        onSave={() => showToast('Cookie preferences saved! 🍪')}
      />

    </div>
  );
}

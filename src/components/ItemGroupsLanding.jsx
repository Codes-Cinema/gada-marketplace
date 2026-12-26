import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Search, X, Sparkles, Package, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { marketplaceApi } from '../api/marketplace';
import { CATEGORY_STORE_TYPES, matchesType } from './CategoryStoresPage';

const ITEM_GROUPS = [
  {
    id: 'food',
    title: 'Food',
    subtitle: 'Hot Meals, Buka Dishes & Grills',
    icon: '🍲',
    badge: 'Hot & Fresh',
    badgeColor: '#FF6B00',
    itemCount: 'Buka Dishes & Fast Bites',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1600&q=80',
    description: 'Steaming hot amala and abula, smoky firewood party jollof, fried rice, pounded yam, spicy grilled chicken, suya, shawarma, and fresh snacks.',
    tags: ['Party Jollof Rice', 'Amala & Abula', 'Pounded Yam', 'Grilled Chicken & Suya', 'Chicken Shawarma']
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    subtitle: 'Medications, Wellness & Care',
    icon: '💊',
    badge: 'Health & Care',
    badgeColor: '#0284C7',
    itemCount: 'Medicines & Wellness',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1600&q=80',
    description: 'Pharmacy essentials: pain relief, cough syrups, multivitamins, first-aid care, wellness products, and baby diapers and wipes.',
    tags: ['Pain Relief & Cold Care', 'Vitamin C & Multivitamins', 'First Aid Supplies', 'Baby Diapers & Wipes', 'Wellness Essentials']
  },
  {
    id: 'market-run',
    title: 'Local Market',
    subtitle: 'Fresh Farm Produce & Tubers',
    icon: '🛍️',
    badge: 'Coming Soon',
    badgeColor: '#FF6B00',
    itemCount: 'Coming soon',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80',
    description: 'Fresh groceries sourced directly from local open-air farm markets: fresh tomatoes, habanero peppers, yam tubers, smoked fish, and local spices.',
    tags: ['Fresh Tomatoes & Peppers', 'Yam Tubers', 'Smoked Fish & Meat', 'Local Cooking Spices', 'Palm Oil & Grains']
  },
  {
    id: 'groceries',
    title: 'Supermarket',
    subtitle: 'Groceries, Household Provisions & Pantry',
    icon: '🛒',
    badge: 'Daily Groceries',
    badgeColor: '#16A34A',
    itemCount: 'Supermarket Provisions',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1600&q=80',
    description: 'Stock your kitchen and home: cooking vegetable oils, rice, pasta, noodles, milk, breakfast cereals, toiletries, and household pantry staples.',
    tags: ['Cooking Vegetable Oil', 'Rice & Golden Penny Pasta', 'Indomie Noodles', 'Breakfast Cereals & Milk', 'Toiletries & Essentials']
  }
];

// Words people are likely to search for, so a search can open the right
// category page. Longer matches count for more ("palm oil" beats "oil").
const SEARCH_KEYWORDS = {
  food: ['food', 'meal', 'rice', 'jollof', 'fried rice', 'amala', 'abula', 'pounded yam', 'eba', 'semo', 'fufu', 'soup', 'egusi', 'efo', 'ewedu', 'stew', 'chicken', 'grilled', 'suya', 'shawarma', 'burger', 'pizza', 'snack', 'small chops', 'puff puff', 'meat pie', 'plantain', 'dodo', 'fries', 'pepper soup', 'asun', 'moi moi', 'beans and', 'spaghetti', 'noodles and', 'restaurant', 'buka', 'breakfast', 'lunch', 'dinner', 'chinese', 'zobo', 'smoothie'],
  pharmacy: ['pharmacy', 'drug', 'medicine', 'medication', 'tablet', 'capsule', 'syrup', 'paracetamol', 'panadol', 'ibuprofen', 'vitamin', 'multivitamin', 'cough', 'cold', 'pain', 'malaria', 'antibiotic', 'antacid', 'first aid', 'plaster', 'bandage', 'thermometer', 'sanitizer', 'diaper', 'wipes', 'pad', 'condom', 'test kit', 'blood pressure', 'inhaler', 'ors', 'wellness'],
  'market-run': ['market', 'tomato', 'pepper', 'tatashe', 'onion', 'ugwu', 'vegetable', 'okra', 'fish', 'smoked fish', 'stockfish', 'crayfish', 'raw meat', 'goat meat', 'palm oil', 'garri', 'yam', 'tuber', 'cassava', 'spice', 'ogbono', 'egusi seed', 'locust beans', 'iru', 'potato', 'fruit', 'banana', 'orange', 'pineapple', 'watermelon', 'grains', 'beans'],
  groceries: ['supermarket', 'grocery', 'groceries', 'provision', 'oil', 'vegetable oil', 'groundnut oil', 'pasta', 'spaghetti pack', 'noodles', 'indomie', 'milk', 'peak', 'cereal', 'cornflakes', 'oats', 'bread', 'sugar', 'salt', 'seasoning', 'maggi', 'knorr', 'tin tomato', 'beverage', 'milo', 'tea', 'coffee', 'juice', 'soft drink', 'water', 'biscuit', 'toiletries', 'soap', 'detergent', 'tissue', 'toothpaste', 'body cream', 'household', 'golden penny', 'rice bag', 'bag of rice']
};

// true: the categories sit under each other. false: the sliding carousel.
const STACKED = true;

const findSearchGroup = (term) => {
  const q = term.toLowerCase();
  let best = null;
  let bestScore = 0;
  ITEM_GROUPS.forEach((group) => {
    const words = [...(SEARCH_KEYWORDS[group.id] || []), group.title.toLowerCase(), ...group.tags.map((t) => t.toLowerCase())];
    // A word must start where the keyword starts: "drugs" matches "drug", "steak" does not match "tea"
    const score = words.reduce((sum, w) => {
      const safe = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(^|[^a-z])${safe}`).test(q) ? sum + w.length : sum;
    }, 0);
    if (score > bestScore) { bestScore = score; best = group; }
  });
  return best;
};


// Each category picture rotates through the real stores we have in it, taken
// from the server. When the server does not share the store list (for example
// with visitors who are not signed in), the category photo stays on its own.
const ROTATE_SECONDS = 4;
const MAX_STORES_PER_CATEGORY = 8;

const storeMatchesGroup = (vendor, groupId) => matchesType(vendor, CATEGORY_STORE_TYPES[groupId]?.types || []);

const pillStyle = {
  position: 'absolute',
  bottom: '12px',
  left: '12px',
  right: '12px',
  width: 'fit-content',
  maxWidth: 'calc(100% - 24px)',
  background: 'rgba(15, 23, 42, 0.85)',
  backdropFilter: 'blur(6px)',
  color: '#FFF',
  fontSize: '12px',
  fontWeight: '800',
  padding: '5px 10px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
};

function PhotoFill({ src, alt, animate }) {
  return (
    <>
      {/* Soft blurred copy fills the space around the photo */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={animate ? 'gada-kenburns' : ''}
        style={{ position: 'absolute', inset: '-24px', width: 'calc(100% + 48px)', height: 'calc(100% + 48px)', objectFit: 'cover', filter: 'blur(22px) brightness(0.85) saturate(1.1)' }}
        loading="lazy"
      />
      {/* The whole photo, never cropped */}
      <img
        src={src}
        alt={alt}
        style={{ position: 'relative', width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 10px 24px rgba(0,0,0,0.25))' }}
        loading="lazy"
      />
    </>
  );
}

function CategoryMedia({ group, stores, step, animate }) {
  const slides = [null, ...stores];
  const current = slides.length > 1 ? step % slides.length : 0;

  return (
    <>
      {slides.map((store, i) => {
        const shown = i === current;
        return (
          <div
            key={store ? `store-${store.id}` : 'category'}
            aria-hidden={!shown}
            style={{ position: 'absolute', inset: 0, opacity: shown ? 1 : 0, transition: 'opacity 0.9s ease', pointerEvents: 'none' }}
          >
            {!store && (
              <>
                <PhotoFill src={group.image} alt={group.title} animate={animate && shown} />
                <div style={pillStyle}>
                  <span>{group.icon}</span>
                  <span>{stores.length ? `${stores.length} ${stores.length === 1 ? 'store' : 'stores'} on Gada` : group.itemCount}</span>
                </div>
              </>
            )}
            {store && (
              <>
                {store.banner ? (
                  <PhotoFill src={store.banner} alt={store.name} animate={animate && shown} />
                ) : (
                  <>
                    <PhotoFill src={group.image} alt="" animate={false} />
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: 'clamp(84px, 11vw, 120px)', height: 'clamp(84px, 11vw, 120px)', borderRadius: '50%', background: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.3)', fontSize: '40px', fontWeight: '900', color: group.badgeColor }}>
                        {store.logo
                          ? <img src={store.logo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                          : (store.name || '?').trim().charAt(0).toUpperCase()}
                      </div>
                    </div>
                  </>
                )}
                <div style={pillStyle} className={shown ? 'gada-store-pill' : ''}>
                  {store.logo && store.banner && (
                    <img src={store.logo} alt="" style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'cover', background: '#FFF' }} loading="lazy" />
                  )}
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{store.name}</span>
                  {store.rating > 0 && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: '#FDE68A' }}>
                      <Star size={12} fill="#FDE68A" /> {store.rating.toFixed(1)}
                    </span>
                  )}
                  <span style={{ fontSize: '11px', padding: '2px 7px', borderRadius: '999px', background: store.isOpen ? '#16A34A' : '#64748B' }}>
                    {store.isOpen ? 'Open' : 'Closed'}
                  </span>
                </div>
              </>
            )}
          </div>
        );
      })}

      {/* Small markers so people can see the picture changes */}
      {slides.length > 1 && (
        <div style={{ position: 'absolute', top: '16px', right: '14px', display: 'flex', gap: '5px' }}>
          {slides.map((_, i) => (
            <span key={i} style={{ width: i === current ? '16px' : '6px', height: '6px', borderRadius: '999px', background: i === current ? '#FFF' : 'rgba(255,255,255,0.55)', transition: 'all 0.4s ease' }} />
          ))}
        </div>
      )}

      {/* Top Badge */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', background: group.badgeColor, color: '#FFF', fontSize: '11px', fontWeight: '800', padding: '4px 10px', borderRadius: '999px', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
        {group.badge}
      </div>
    </>
  );
}

export default function ItemGroupsLanding({
  onOpenAuth,
  currentLocation,
  onOpenLocationModal,
  onSelectGroup,
  onOpenPartnerRegistration,
  onOpenLogistics,
  onOpenFaq,
  guestCanBrowse = false,
  onBrowseStores,
  searchQuery = '',
  setSearchQuery
}) {
  const [searchInput, setSearchInput] = useState(searchQuery || '');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  const AUTOPLAY_MS = 6000;
  const [storesByGroup, setStoresByGroup] = useState({});
  const [tick, setTick] = useState(0);

  // Load the real stores once, and group them by category
  useEffect(() => {
    let alive = true;
    marketplaceApi.getVendors()
      .then((list) => {
        if (!alive) return;
        const grouped = {};
        ITEM_GROUPS.forEach((g) => {
          grouped[g.id] = list
            .filter((v) => storeMatchesGroup(v, g.id))
            .sort((a, b) => (b.isOpen - a.isOpen) || (b.rating - a.rating))
            .slice(0, MAX_STORES_PER_CATEGORY);
        });
        setStoresByGroup(grouped);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // One clock for all the cards; each card changes a second after the one above it
  const hasStores = Object.values(storesByGroup).some((l) => l.length > 0);
  useEffect(() => {
    if (!hasStores || reduceMotion) return undefined;
    const t = setInterval(() => {
      if (typeof document === 'undefined' || !document.hidden) setTick((n) => n + 1);
    }, 1000);
    return () => clearInterval(t);
  }, [hasStores, reduceMotion]);

  // Work out which card is centred while the visitor swipes or scrolls
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const onScroll = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const d = Math.abs(child.offsetLeft + child.offsetWidth / 2 - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActiveSlide(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  // Fade the section in when it reaches the screen, and only autoplay while it is visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setRevealed(true);
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goToSlide = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const target = (idx + ITEM_GROUPS.length) % ITEM_GROUPS.length;
    const child = el.children[target];
    if (!child) return;
    el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2, behavior: 'smooth' });
  };

  const autoplayOn = !STACKED && !reduceMotion && !paused && inView;

  useEffect(() => {
    if (!autoplayOn) return undefined;
    const t = setTimeout(() => goToSlide(activeSlide + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [autoplayOn, activeSlide]);

  const handleSearchTrigger = (customTerm) => {
    const term = typeof customTerm === 'string' ? customTerm : searchInput;
    if (setSearchQuery) {
      setSearchQuery(term);
    }
    if (guestCanBrowse && onBrowseStores) {
      onBrowseStores();
      return;
    }
    // Open the category that matches the search, so visitors see the stores
    // there first. Anything we cannot place opens Food, the busiest category.
    if (onSelectGroup) {
      onSelectGroup(findSearchGroup(term) || ITEM_GROUPS[0]);
      return;
    }
    if (onOpenAuth) {
      onOpenAuth(
        'register',
        term.trim()
          ? `Sign up to search for "${term.trim()}" and see who sells it near you.`
          : 'Sign up to search and order from stores near you.'
      );
    }
  };

  const handleGroupClick = (group) => {
    if (onSelectGroup) {
      onSelectGroup(group);
    } else if (onOpenAuth) {
      onOpenAuth('register', `Sign up to see ${group.title.toLowerCase()} stores near you.`);
    }
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#F8FAFC' }}>
      {/* GROUPS / TYPES OF ITEMS SECTION */}
      <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '40px 24px 60px' }}>
        {/* HERO SEARCH BAR ON TOP OF CATEGORIES PREVIEW */}
        <div style={{ maxWidth: '780px', margin: '56px auto 40px' }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearchTrigger();
            }}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 12px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)',
              borderRadius: '9999px',
              background: '#FFFFFF',
              border: '2px solid #E2E8F0',
              padding: '6px 8px 6px 20px',
              transition: 'border-color 0.2s, box-shadow 0.2s'
            }}
          >
            <Search size={22} color="#FF6B00" style={{ flexShrink: 0, marginRight: '12px' }} />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search food, pharmacy, local market produce & supermarkets..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: 'clamp(14px, 2vw, 16px)',
                fontWeight: '600',
                color: '#0F172A',
                minWidth: '120px'
              }}
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94A3B8',
                  cursor: 'pointer',
                  padding: '6px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  marginRight: '6px'
                }}
              >
                <X size={18} />
              </button>
            )}
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #FF6B00 0%, #FF8533 100%)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '9999px',
                padding: '12px 26px',
                fontSize: '14px',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(255, 107, 0, 0.35)',
                flexShrink: 0,
                transition: 'transform 0.15s ease'
              }}
            >
              <span>Search</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Trending Suggestions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              marginTop: '16px',
              fontSize: '12px',
              color: '#64748B'
            }}
          >
            <span style={{ fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} color="#FF6B00" />
              <span>Trending:</span>
            </span>
            {['Party Jollof Rice', 'Amala & Abula', 'Paracetamol', 'Fresh Tomatoes', 'Grilled Chicken', 'Bread'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSearchInput(tag);
                  handleSearchTrigger(tag);
                }}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '9999px',
                  padding: '4px 12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#334155',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div ref={sectionRef} className={`gada-reveal${revealed ? ' is-in' : ''}`}>
        {/* Categories Preview Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: '900', color: '#0F172A' }}>
            Food, Pharmacy, Local Market & Supermarket
          </h2>
          <p style={{ fontSize: '14px', color: '#64748B', maxWidth: '620px', margin: '8px auto 0' }}>
            Pick a category to see the stores near you. Sign up with your phone number to see menus and prices, and order for delivery to your door.
          </p>
        </div>

        {/* The 4 Categories: one in front, the next one peeking in */}
        <div
          style={{ position: 'relative', margin: STACKED ? 0 : '0 -24px' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
        <div
          ref={trackRef}
          className={STACKED ? 'gada-cat-stack' : 'gada-cat-track'}
          style={STACKED ? {
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(18px, 2.5vw, 28px)'
          } : {
            position: 'relative',
            display: 'flex',
            gap: 'clamp(10px, 2vw, 20px)',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            padding: '6px 9% 26px'
          }}
        >
          {ITEM_GROUPS.map((group, idx) => {
            const isHovered = hoveredCard === group.id;
            const isActive = STACKED || activeSlide === idx;

            return (
              <div
                key={group.id}
                className={`gada-cat-card${STACKED && idx % 2 === 1 ? ' gada-cat-card--flip' : ''}`}
                onClick={() => (isActive ? handleGroupClick(group) : goToSlide(idx))}
                onMouseEnter={() => setHoveredCard(group.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  border: isHovered && isActive ? '1.5px solid #FF6B00' : '1.5px solid #E2E8F0',
                  boxShadow: isActive ? '0 18px 40px rgba(15, 23, 42, 0.10)' : '0 4px 12px rgba(15, 23, 42, 0.04)',
                  cursor: 'pointer',
                  opacity: isActive ? 1 : 0.55,
                  transform: isActive ? 'scale(1)' : 'scale(0.94)',
                  transition: 'transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.6s ease, box-shadow 0.4s ease, border-color 0.25s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: STACKED ? 'none' : '0 0 100%',
                  scrollSnapAlign: 'center',
                  scrollSnapStop: 'always'
                }}
              >
                {/* Image Cover Banner */}
                <div className="gada-cat-media" style={{ position: 'relative', height: 'clamp(220px, 38vw, 440px)', width: '100%', overflow: 'hidden', background: '#0F172A' }}>
                  <CategoryMedia group={group} stores={storesByGroup[group.id] || []} step={Math.floor((tick + idx) / ROTATE_SECONDS)} animate={isActive} />
                </div>

                {/* Card Content */}
                <div className={`gada-cat-body${isActive ? ' gada-fade-up' : ''}`} style={{ padding: 'clamp(20px, 2.6vw, 28px) clamp(20px, 3vw, 32px)', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3
                    style={{
                      fontSize: 'clamp(21px, 2.4vw, 26px)',
                      fontWeight: '800',
                      color: '#0F172A',
                      marginBottom: '8px',
                      lineHeight: 1.3
                    }}
                  >
                    {group.title}
                  </h3>

                  <p
                    style={{
                      fontSize: 'clamp(14.5px, 1.4vw, 16px)',
                      color: '#64748B',
                      lineHeight: 1.55,
                      maxWidth: '760px',
                      marginBottom: '16px'
                    }}
                  >
                    {group.description}
                  </p>

                  {/* Sample items tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {group.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '12.5px',
                          fontWeight: '700',
                          background: '#F1F5F9',
                          color: '#334155',
                          padding: '3px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                    {group.tags.length > 3 && (
                      <span
                        style={{
                          fontSize: '12.5px',
                          fontWeight: '700',
                          background: '#FFF4EC',
                          color: '#FF6B00',
                          padding: '3px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        +{group.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  <span className="gada-see-more" style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#FF6B00', fontWeight: '800', fontSize: '14.5px' }}>
                    {group.id === 'market-run' ? 'See what is coming' : (storesByGroup[group.id]?.length ? `See all ${group.title.toLowerCase()} stores` : `See ${group.title.toLowerCase()} stores`)}
                    <ArrowRight size={16} />
                  </span>

                </div>
              </div>
            );
          })}
        </div>

          {!STACKED && [{ dir: -1, Icon: ChevronLeft, side: 'left', label: 'Previous category' }, { dir: 1, Icon: ChevronRight, side: 'right', label: 'Next category' }].map(({ dir, Icon, side, label }) => {
            const disabled = dir < 0 ? activeSlide === 0 : activeSlide === ITEM_GROUPS.length - 1;
            return (
              <button
                key={side}
                type="button"
                aria-label={label}
                className="gada-cat-arrow"
                onClick={() => goToSlide(activeSlide + dir)}
                disabled={disabled}
                style={{
                  position: 'absolute',
                  top: 'calc(6px + clamp(220px, 38vw, 440px) / 2)',
                  [side]: 'max(6px, calc(9% - 23px))',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.95)',
                  color: '#0F172A',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: disabled ? 'default' : 'pointer',
                  opacity: disabled ? 0 : 1,
                  pointerEvents: disabled ? 'none' : 'auto',
                  transition: 'opacity 0.25s ease, transform 0.2s ease'
                }}
              >
                <Icon size={24} />
              </button>
            );
          })}
        </div>

        {/* Dots: the active one fills up until the next card slides in */}
        {!STACKED && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
          {ITEM_GROUPS.map((group, idx) => {
            const isActive = activeSlide === idx;
            return (
              <button
                key={group.id}
                type="button"
                aria-label={`Show ${group.title}`}
                aria-current={isActive}
                onClick={() => goToSlide(idx)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  width: isActive ? '36px' : '9px',
                  height: '9px',
                  borderRadius: '999px',
                  border: 'none',
                  padding: 0,
                  background: isActive ? '#FED7AA' : '#CBD5E1',
                  cursor: 'pointer',
                  transition: 'width 0.4s cubic-bezier(0.22, 0.61, 0.36, 1), background 0.3s ease'
                }}
              >
                {isActive && (
                  <span
                    key={`fill-${activeSlide}`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: autoplayOn || reduceMotion ? undefined : '100%',
                      background: '#FF6B00',
                      borderRadius: '999px',
                      animation: autoplayOn ? `gadaDotFill ${AUTOPLAY_MS}ms linear forwards` : 'none'
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        )}
        </div>
      </section>

      {/* Send a package */}
      {onOpenLogistics && (
        <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px 56px' }}>
          <button
            type="button"
            onClick={onOpenLogistics}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: '20px', padding: '20px 24px', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}
          >
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#FFF4EC', color: '#FF6B00', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Package size={24} />
            </span>
            <span style={{ flex: '1 1 260px' }}>
              <span style={{ display: 'block', fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Send a package</span>
              <span style={{ display: 'block', fontSize: '14px', color: '#64748B', marginTop: '2px' }}>A Gada rider picks it up and delivers it anywhere in your city. You see the price before you book.</span>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FF6B00', color: '#FFF', borderRadius: '12px', padding: '11px 18px', fontWeight: '700', fontSize: '14px' }}>
              Book a rider <ArrowRight size={16} />
            </span>
          </button>
        </section>
      )}

    </div>
  );
}


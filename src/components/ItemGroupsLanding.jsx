import React, { useState } from 'react';
import { Search, X, Truck } from 'lucide-react';
import HowItWorks from './HowItWorks';
import GoodToKnow from './GoodToKnow';

const ITEM_GROUPS = [
  {
    id: 'food',
    title: 'Food',
    subtitle: 'Hot Meals, Buka Dishes & Grills',
    icon: '🍲',
    badge: 'Hot & Fresh',
    badgeColor: '#FF6B00',
    itemCount: 'Buka Dishes & Fast Bites',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    description: 'Jollof, amala, pounded yam, suya, shawarma and more from restaurants and bukas near you.',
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
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
    description: 'Everyday medicines, vitamins, first aid and baby care from pharmacies around you.',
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
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    description: 'Tomatoes, pepper, yam, fish and other market items, bought for you and brought home.',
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
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80',
    description: 'Rice, oil, noodles, milk, toiletries and other provisions from supermarkets near you.',
    tags: ['Cooking Vegetable Oil', 'Rice & Golden Penny Pasta', 'Indomie Noodles', 'Breakfast Cereals & Milk', 'Toiletries & Essentials']
  }
];

export default function ItemGroupsLanding({
  onOpenAuth,
  currentLocation,
  onOpenLocationModal,
  onSelectGroup,
  onOpenPartnerRegistration,
  onOpenLogistics,
  guestCanBrowse = false,
  onBrowseStores,
  onOpenFaq,
  searchQuery = '',
  setSearchQuery
}) {
  const [searchInput, setSearchInput] = useState(searchQuery || '');
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleSearchTrigger = (customTerm) => {
    const term = typeof customTerm === 'string' ? customTerm : searchInput;
    if (setSearchQuery) {
      setSearchQuery(term);
    }
    if (guestCanBrowse && onBrowseStores) {
      onBrowseStores();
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
        {/* Hero: headline and search */}
        <div style={{ maxWidth: '780px', margin: '32px auto 48px' }}>
          <h1 style={{ fontSize: 'clamp(28px, 4.5vw, 42px)', fontWeight: '800', color: '#0F172A', lineHeight: 1.15, letterSpacing: '-0.5px', textAlign: 'center', margin: '0 0 10px' }}>
            Food, medicine and groceries from shops near you
          </h1>
          <p style={{ fontSize: '16px', color: '#64748B', textAlign: 'center', margin: '0 0 28px' }}>
            Order from local restaurants, pharmacies and supermarkets, and a Gada rider brings it to your door.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearchTrigger();
            }}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
              borderRadius: '14px',
              background: '#FFFFFF',
              border: '1px solid #CBD5E1',
              padding: '6px 8px 6px 20px',
              transition: 'border-color 0.2s, box-shadow 0.2s'
            }}
          >
            <Search size={22} color="#FF6B00" style={{ flexShrink: 0, marginRight: '12px' }} />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="What do you need today?"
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
                background: '#FF6B00',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '10px',
                padding: '11px 24px',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexShrink: 0,
                transition: 'transform 0.15s ease'
              }}
            >
              <span>Search</span>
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
            <span style={{ fontWeight: '600', color: '#64748B' }}>Popular:</span>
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

        {/* Section header */}
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            What you can order
          </h2>
          <p style={{ fontSize: '14px', color: '#64748B', margin: '4px 0 0' }}>
            {guestCanBrowse
              ? 'Pick a category to see stores near you, their menus and prices.'
              : 'Pick a category and sign up with your phone number to see stores near you.'}
          </p>
        </div>

        {/* The Grid of 4 Categories */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}
        >
          {ITEM_GROUPS.map((group) => {
            const isHovered = hoveredCard === group.id;

            return (
              <div
                key={group.id}
                onClick={() => handleGroupClick(group)}
                onMouseEnter={() => setHoveredCard(group.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid #E2E8F0',
                  boxShadow: isHovered ? '0 6px 18px rgba(15, 23, 42, 0.08)' : 'none',
                  cursor: 'pointer',
                  transition: 'box-shadow 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Image Cover Banner */}
                <div style={{ position: 'relative', height: '150px', width: '100%', overflow: 'hidden' }}>
                  <img
                    src={group.image}
                    alt={group.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    loading="lazy"
                  />
                  {group.badge === 'Coming Soon' && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: '#FFFFFF',
                        color: '#0F172A',
                        fontSize: '12px',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '6px'
                      }}
                    >
                      Coming soon
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3
                    style={{
                      fontSize: '17px',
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
                      fontSize: '13px',
                      color: '#64748B',
                      lineHeight: 1.5,
                      marginBottom: '12px',
                      flex: 1
                    }}
                  >
                    {group.description}
                  </p>

                  <span style={{ fontSize: '13px', fontWeight: '700', color: '#FF6B00' }}>
                    {group.badge === 'Coming Soon' ? 'Coming soon' : 'Browse stores →'}
                  </span>

                </div>
              </div>
            );
          })}
        </div>
        {/* Package delivery: one of the main services, so it gets its own banner */}
        {onOpenLogistics && (
          <div
            className="package-banner"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              flexWrap: 'wrap',
              background: '#EEF4FF',
              border: '1px solid #C7D7FE',
              borderRadius: '16px',
              padding: '20px 24px',
              margin: '40px 0 0'
            }}
          >
            <span
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: '#0B4FD8',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Truck size={26} />
            </span>
            <div style={{ flex: '1 1 260px', minWidth: 0 }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 4px' }}>
                Send a package
              </h2>
              <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                A Gada rider picks it up and delivers it anywhere in your city. You see the price before you book, and you can track it all the way.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenLogistics}
              style={{
                background: '#0B4FD8',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '10px',
                padding: '12px 22px',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexShrink: 0
              }}
            >
              <Truck size={18} />
              <span>Book a rider</span>
            </button>
          </div>
        )}
      </section>

      <HowItWorks />
      <GoodToKnow onOpenFaq={onOpenFaq} />
    </div>
  );
}


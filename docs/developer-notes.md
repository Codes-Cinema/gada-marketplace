# Gada Marketplace website: notes for the developer

Repo: https://github.com/Codes-Cinema/gada-marketplace (branch `main`)

The live site (gadamarketplace.com) still runs the older version. Nothing from
this repo has been deployed.

## What changed in this repo

- **Homepage:** same layout as the live site, with these differences:
  - A fifth category card, "Send a Package" (box photo), opens Book a rider.
  - The floating button is FAQ, not Book.
  - The reviews section keeps its 3-card layout but describes what vendors,
    riders and store agents do. The made-up people, quotes, star ratings and
    numbers are gone.
  - There are no lock icons on the cards, and no "Categories Preview" label.
- **Category cards:** each shows its whole photo. When
  `/marketplace/vendors` returns data, the photo rotates through the real
  stores in that category.
- **Search:** search and the Trending chips open the matching category page.
- **Visitors:** they can open stores and menus. Sign-in is asked only when
  they add an item, and the item goes into the cart after sign-in.
- **Layout and look:** the page runs the full width of the screen. Colours
  are limited to Gada orange and blue with greys, flat with no glows or
  gradients. Category photos are taller.
- **App icons and store logos:** the real Gada Marketplace, Gada Ride and
  Gada Vendor icons (`public/images/apps/`). Store links use the Google Play
  and Apple logos instead of written labels (`src/components/StoreIcons.jsx`).
- **Footer:** same layout as the live site, with corrected details:
  - real store links for all three apps (in `src/data/gadaApps.js`)
  - riders and agents sign up only in the Gada Ride app
  - a "Follow us" column with the real accounts: Instagram
    @gadamarketplace_ and @gada.ride, TikTok @gada.ride, X @Gadaride
  - Partners & Ecosystem lists Vendor, Rider and Store Agent separately, plus
    Market Run marked Coming soon
  - no GDPR or DSA badges, and no LinkedIn
- **Other pages:** legal pages and contact details are updated.

## Server changes needed

### 1. Return 401, not 500, when a JSON request has no token

The website sends `Accept: application/json`, and with that header the server
crashes instead of saying "not signed in":

```
curl -H "Accept: */*"              https://gadatechadmin.com/api/v1/marketplace/vendors   -> 401 {"success":false,"message":"Unauthenticated."}
curl -H "Accept: application/json" https://gadatechadmin.com/api/v1/marketplace/vendors   -> 500 (empty body)
```

This looks like Laravel's auth middleware trying to redirect to a `login`
route that does not exist. Return `null` from `redirectTo()` for API requests,
or render `AuthenticationException` as a 401 JSON response. The mobile apps
benefit too: an expired token currently looks like a server error.

### 2. Let visitors see stores and menus

Please allow these `GET` requests without a token. Responses stay the same as
now:

- `/api/v1/marketplace/vendors`
- `/api/v1/marketplace/vendors/{id}`
- `/api/v1/marketplace/vendors/{id}/menu`
- `/api/v1/marketplace/products/{id}`
- optional: `/api/v1/marketplace/vendors/nearby`

Until this is done, visitors who are not signed in see these limits:

- the homepage store rotation does not run
- category pages say "Sign in to see stores"
- opening a store asks them to sign in

No website change is needed once it's done. More detail is in
`docs/backend-requests.md`.

## Website clean-up still to do

1. **`#cart` shows an old page with made-up content.** `gadamarketplace.com/#cart`
   renders `src/components/CartPage.tsx`. That page:
   - comes from the old Next.js code and uses Tailwind classes, but Tailwind is
     not installed, so it shows unstyled
   - lists stores that are not ours (KFC Express, Mega Mart, Tastia) and
     "Today's Top Offers"

   Suggested fix: make `#cart` open the cart drawer (`CartDrawer`, which uses
   the real cart in `CartContext`). Then delete `CartPage.tsx`,
   `CartSummary.tsx`, `cart/EmptyCartView.tsx`, `store/useCartStore.ts` and
   `lib/mockAdapter.ts`.

2. **Unused code.** 50 of the 107 files in `src` are never imported (checked
   with Vite's module graph). Main groups:
   - `src/app` (Next.js routes)
   - `components/checkout/*` (Paystack and Flutterwave buttons)
   - `components/vendor/*` and `components/testimonials/*`
   - `MarketRunPage.jsx`, `RiderPortal.jsx`, `OrderTrackingPage.tsx`
   - `store/useAuthStore.ts`, `hooks/*`, `types/*`, `data/testimonialsData.js`

   Some files the app does use still carry mock code:
   - `api/index.js`: `cartApi`, `checkoutApi` and `orderApi` run on local mock
     data (`LIVE_LEGACY = false`) and nothing calls them
   - `services/authService.js`: demo users ("Babatunde Ogunlesi", "Agent Tunde")
   - `data/marketplaceData.js`: mock vendors and items

   The real cart, checkout, orders and wallet go through `api/marketplace.js`,
   `api/wallet.js` and `api/payments.js`. The mock code is safe to remove.

3. **Paystack script on every page.** `index.html` loads
   `https://js.paystack.co/v1/inline.js`, and its stylesheet is blocked by the
   browser (`ERR_BLOCKED_BY_RESPONSE.NotSameOrigin`), which logs an error on
   every page load. Only the unused `PaystackCheckoutButton.tsx` refers to it,
   so the script tag can go.

4. **Duplicate store requests.** Each page load calls `/marketplace/vendors`
   twice in production: once for the visitor check in `App.jsx` and once for
   the homepage rotation in `ItemGroupsLanding.jsx`. It's 4 times in dev
   because of StrictMode. One shared request would do.

5. **Profile page for visitors.** `#profile` when not signed in still calls
   `/account/wallet-balance` and `/marketplace/orders`. Skip those calls when
   there is no user.

6. **Google Maps key.** `VITE_GOOGLE_MAPS_API_KEY` is not set, so address
   autocomplete falls back to the Gada address search and the map uses the
   unkeyed embed. If there's a key, add it in the Vercel environment settings.

7. **No lint or tests.** `package.json` has only dev, build and preview
   scripts.

## Checked and working

- The build passes. No console errors from the site's own code.
- Phones (360, 390 and 768 px wide) have no sideways scrolling.
- All app store links, phone, email and WhatsApp links work, and Register as
  a Vendor opens business.gadaride.com.
- The legal pages, cookie settings, FAQ, location picker, sign-in and Book a
  rider all open.
- Tested with mocked data:
  - visitor opens a category, then a store, adds an item, signs in, and the
    item is added to the cart (`POST` cart with `marketplace_product_id`)
  - a store the server blocks asks the visitor to sign in, then opens
- The address add, update and delete endpoints exist on the server.

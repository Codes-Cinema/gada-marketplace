# Backend requests for the marketplace website

Short list of server changes the website needs. Each one is small and read-only.

## 1. Let visitors see the store list before signing in

Today every store request needs a signed-in customer. On the website, each
homepage category (Food, Pharmacy, Supermarket, Local Market) now opens a page
listing the stores in that category, and asks the visitor to sign in only when
they click a store. Store pages, menus, cart and checkout stay behind sign-in.

Please allow this `GET` request **without** a token (same response as now):

| Request | Used for |
|---|---|
| `GET /api/v1/marketplace/vendors` | Store list on the category pages, filtered by each store's `type` (`restaurant`, `pharmacy`, `grocery`/`supermarket`, `market`) |

Optional, for later: `GET /api/v1/marketplace/vendors/nearby` without a token,
so the list can come pre-sorted by distance from the server.

Everything else (store page, menu, cart, checkout, wallet, orders, favourites,
profile) should stay behind sign-in.

No website change is needed after this: until the request is opened, the
category page shows a "Sign in to see stores" message instead of the list.

## 2. Return 401 JSON, not 500, when a token is missing

Calling the requests above without a token currently returns **HTTP 500** with
an empty body when the request goes straight to `gadatechadmin.com` (through a
proxy it returns `{"success":false,"message":"Unauthenticated."}`). It looks
like the auth middleware tries to redirect to a `login` route that does not
exist. Returning `401` with
`{"success":false,"message":"Unauthenticated."}` for API requests would make
errors clear for the website and the apps.

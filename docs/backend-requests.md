# Backend requests for the marketplace website

Short list of server changes the website needs. Each one is small and read-only.

## 1. Let visitors browse stores and menus before signing in

Today every store request needs a signed-in customer. On the website, each
homepage category (Food, Pharmacy, Supermarket, Local Market) opens a page
listing its stores. Visitors can open any store and see its menu and prices,
and are asked to sign in only when they add an item to order.

Please allow these `GET` requests **without** a token (same responses as now):

| Request | Used for |
|---|---|
| `GET /api/v1/marketplace/vendors` | Store list on the category pages, filtered by each store's `type` (`restaurant`, `pharmacy`, `grocery`/`supermarket`, `market`) |
| `GET /api/v1/marketplace/vendors/{id}` | Store page |
| `GET /api/v1/marketplace/vendors/{id}/menu` | Store menu and prices |
| `GET /api/v1/marketplace/products/{id}` | Item details |

Optional: `GET /api/v1/marketplace/vendors/nearby` without a token, so the list
can come pre-sorted by distance from the server.

Everything else (cart, checkout, wallet, orders, favourites, profile) should
stay behind sign-in.

No website change is needed after this. Until then, the category page shows a
"Sign in to see stores" message, and a store the server will not show a visitor
asks them to sign in and then opens.

## 2. Return 401 JSON, not 500, when a token is missing

Calling the requests above without a token returns **HTTP 500** with an
empty body whenever the request sends `Accept: application/json` (as the website
and apps do). With `Accept: */*` the same request correctly returns `401`
`{"success":false,"message":"Unauthenticated."}`. It looks like the auth
middleware tries to redirect to a `login` route that does not exist. Returning `401` with
`{"success":false,"message":"Unauthenticated."}` for API requests would make
errors clear for the website and the apps.

# Backend requests for the marketplace website

Short list of server changes the website needs. Each one is small and read-only.

## 1. Let visitors browse stores and menus before signing in

Today every store request needs a signed-in customer, so visitors only see the
homepage until they create an account. Most visitors leave at that point. The
website is already built to let guests look around and to ask them to sign in
only when they add something to the cart or check out.

Please allow these `GET` requests **without** a token (same responses as now):

| Request | Used for |
|---|---|
| `GET /api/v1/marketplace/vendors` | Store list (the website also uses this to detect that guest browsing is open) |
| `GET /api/v1/marketplace/vendors/nearby?latitude=&longitude=&radius=&type=` | Stores near the visitor's area |
| `GET /api/v1/marketplace/vendors/{id}` | Store page |
| `GET /api/v1/marketplace/vendors/{id}/menu` | Store menu and prices |
| `GET /api/v1/marketplace/products/{id}` | Item details |

Everything else (cart, checkout, wallet, orders, favourites, profile) should
stay behind sign-in.

No website change is needed after this: once `GET /marketplace/vendors` answers
without a token, guests can open categories, stores and menus straight away.

## 2. Return 401 JSON, not 500, when a token is missing

Calling the requests above without a token currently returns **HTTP 500** with
an empty body when the request goes straight to `gadatechadmin.com` (through a
proxy it returns `{"success":false,"message":"Unauthenticated."}`). It looks
like the auth middleware tries to redirect to a `login` route that does not
exist. Returning `401` with
`{"success":false,"message":"Unauthenticated."}` for API requests would make
errors clear for the website and the apps.

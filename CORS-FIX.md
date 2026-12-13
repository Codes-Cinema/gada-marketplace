# Fixing "CORS failed" on wallet top-up

The browser blocks requests from the Gada web app to the backend when the backend
does not allow the web app's origin. The fix is to send API calls to the same origin
as the web app, so no cross-origin request is made.

## Development (npm run dev)

In `.env`:

    VITE_API_URL=/api/v1
    VITE_API_PROXY_TARGET=https://your-backend-domain.com

Restart `npm run dev`. Requests to `/api/v1/...` are forwarded to
`https://your-backend-domain.com/api/v1/...` by the Vite dev server.

## Production

Serve the built `dist/` folder from the same domain as the API path and proxy `/api/`
to the backend.

nginx:

    location /api/ {
        proxy_pass https://your-backend-domain.com/api/;
        proxy_set_header Host your-backend-domain.com;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

Set `VITE_API_URL=/api/v1` before `npm run build`.

## Alternative (backend change)

If the backend team can change it instead, add the web app's origin to the allowed
origins for `/api/*` (Laravel: `config/cors.php`, `allowed_origins`), and allow the
`Authorization` and `Content-Type` headers.

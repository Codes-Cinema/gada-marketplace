/**
 * Single place for everything that needs a Google Maps key.
 *
 * Set VITE_GOOGLE_MAPS_API_KEY in .env (or the host's environment settings) and restart the dev server.
 * The key must have these APIs enabled in Google Cloud:
 *   - Maps JavaScript API  (address autocomplete on logistics booking)
 *   - Places API           (address autocomplete on logistics booking)
 *   - Maps Embed API       (location map in the header popup)
 */
export const GOOGLE_MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

export const isGoogleMapsEnabled = () => Boolean(GOOGLE_MAPS_KEY);

if (!GOOGLE_MAPS_KEY && import.meta.env.DEV) {
  console.warn(
    '[Gada] VITE_GOOGLE_MAPS_API_KEY is not set. Address autocomplete will use the Gada address search, and the location map will use the unkeyed view.'
  );
}

let loadPromise = null;

/** Loads the Maps JavaScript API with the Places library, once per page. */
export function loadGoogleMaps() {
  if (!GOOGLE_MAPS_KEY) return Promise.reject(new Error('Google Maps is not configured.'));
  if (window.google?.maps?.places) return Promise.resolve(window.google);
  if (!loadPromise) {
    loadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_KEY)}&libraries=places&v=weekly`;
      script.async = true;
      script.onload = () => resolve(window.google);
      script.onerror = () => {
        loadPromise = null;
        reject(new Error('Could not load Google Maps. Check the key and that the API is enabled.'));
      };
      document.head.appendChild(script);
    });
  }
  return loadPromise;
}

/** Keyed Embed API URL when a key is set, otherwise the unkeyed view. */
export function googleEmbedUrl({ lat, lng, zoom = 15 }) {
  if (GOOGLE_MAPS_KEY) {
    return `https://www.google.com/maps/embed/v1/view?key=${encodeURIComponent(GOOGLE_MAPS_KEY)}&center=${lat},${lng}&zoom=${zoom}`;
  }
  return `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=${zoom}&output=embed`;
}

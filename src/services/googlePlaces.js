/**
 * Google Places Autocomplete for the logistics address fields.
 * Needs VITE_GOOGLE_MAPS_API_KEY with the "Maps JavaScript API" and "Places API" enabled.
 */
const KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
let loadPromise = null;

export const placesEnabled = () => !!KEY;

export function loadGooglePlaces() {
  if (!KEY) return Promise.reject(new Error('Google Maps is not configured.'));
  if (window.google?.maps?.places) return Promise.resolve(window.google);
  if (!loadPromise) {
    loadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&libraries=places&v=weekly`;
      script.async = true;
      script.onload = () => resolve(window.google);
      script.onerror = () => {
        loadPromise = null;
        reject(new Error('Could not load Google Maps.'));
      };
      document.head.appendChild(script);
    });
  }
  return loadPromise;
}

/** A session token groups keystrokes and the final selection into one billable session. */
export async function createSessionToken() {
  const g = await loadGooglePlaces();
  return new g.maps.places.AutocompleteSessionToken();
}

/** Suggestions for the typed text, limited to Nigeria. */
export async function fetchPlaceSuggestions(input, sessionToken) {
  const g = await loadGooglePlaces();
  const { suggestions } = await g.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions({
    input,
    includedRegionCodes: ['ng'],
    sessionToken,
  });
  return suggestions
    .filter((s) => s.placePrediction)
    .map((s) => ({
      label: s.placePrediction.text.text,
      prediction: s.placePrediction,
    }));
}

/** Turns a chosen suggestion into { label, latitude, longitude }. */
export async function resolvePlace(prediction) {
  const place = prediction.toPlace();
  await place.fetchFields({ fields: ['location', 'formattedAddress'] });
  return {
    label: place.formattedAddress || prediction.text.text,
    latitude: place.location.lat(),
    longitude: place.location.lng(),
  };
}

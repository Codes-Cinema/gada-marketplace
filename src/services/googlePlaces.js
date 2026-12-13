/** Google Places Autocomplete for logistics address fields. Uses the shared loader in googleMaps.js. */
import { isGoogleMapsEnabled, loadGoogleMaps } from './googleMaps';

export const placesEnabled = isGoogleMapsEnabled;
export const loadGooglePlaces = loadGoogleMaps;

/** A session token groups keystrokes and the final selection into one billable session. */
export async function createSessionToken() {
  const g = await loadGoogleMaps();
  return new g.maps.places.AutocompleteSessionToken();
}

/** Suggestions for the typed text, limited to Nigeria. */
export async function fetchPlaceSuggestions(input, sessionToken) {
  const g = await loadGoogleMaps();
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

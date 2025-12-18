
// Using Google Places API "New" (Places API v2) via REST
// Docs: https://developers.google.com/maps/documentation/places/web-service/text-search

export interface GooglePlace {
  name: string;
  formattedAddress: string;
  rating?: number;
  userRatingCount?: number;
  websiteUri?: string;
  nationalPhoneNumber?: string;
  businessStatus?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  types?: string[];
  googleMapsUri?: string;
}

export async function searchGooglePlaces(
  query: string,
  apiKey: string,
  limit: number = 20
): Promise<GooglePlace[]> {

  // We use Text Search (New)
  const url = "https://places.googleapis.com/v1/places:searchText";

  const body = {
    textQuery: query,
    maxResultCount: limit,
    // We can add locationBias if we had lat/lon, but text query usually handles "Barbearia em Araruna PR" well.
  };

  // Correct FieldMask for the new API
  const fieldMask = [
    "places.displayName",
    "places.formattedAddress",
    "places.rating",
    "places.userRatingCount",
    "places.websiteUri",
    "places.nationalPhoneNumber",
    "places.businessStatus",
    "places.location",
    "places.types",
    "places.googleMapsUri"
  ].join(",");

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": fieldMask
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Google Places API Error: ${res.status} ${err}`);
  }

  const data = await res.json();

  if (!data.places) return [];

  // Map raw response to cleaner interface
  return data.places.map((p: any) => ({
    name: p.displayName?.text || "Unknown",
    formattedAddress: p.formattedAddress,
    rating: p.rating,
    userRatingCount: p.userRatingCount,
    websiteUri: p.websiteUri,
    nationalPhoneNumber: p.nationalPhoneNumber,
    businessStatus: p.businessStatus,
    location: {
      latitude: p.location?.latitude,
      longitude: p.location?.longitude
    },
    types: p.types,
    googleMapsUri: p.googleMapsUri
  }));
}

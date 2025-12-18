import { SEGMENT_MAP, SegmentType } from "./segment-map";

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
  boundingbox: string[];
}

export async function geocodeCity(city: string, state: string) {
  const query = new URLSearchParams({
    city,
    state,
    country: "Brazil",
    format: "json",
    limit: "1"
  });

  const url = `https://nominatim.openstreetmap.org/search?${query.toString()}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "SellBuilderApp/1.0" }
  });

  if (!res.ok) throw new Error("Failed to geocode");
  const data = await res.json() as NominatimResult[];
  if (data.length === 0) return null;
  return {
    lat: parseFloat(data[0].lat),
    lon: parseFloat(data[0].lon),
    name: data[0].display_name,
    bbox: data[0].boundingbox // [minLat, maxLat, minLon, maxLon]
  };
}

export interface OverpassElement {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

export async function searchPOIs(
  lat: number,
  lon: number,
  segment: string,
  radiusKm: number = 5,
  limit: number = 50
): Promise<OverpassElement[]> {

  // Get tags from segment map
  const config = SEGMENT_MAP[segment as SegmentType] || SEGMENT_MAP.OTHER;

  // Construct Selector. We interpret the array as OR conditions if keys differ,
  // or we can allow one big regex.
  // For simplicity, let's just generate a Union in Overpass QL
  // (node[...]; way[...];)

  const radiusMeters = radiusKm * 1000;
  const around = `(around:${radiusMeters},${lat},${lon})`;

  // Build query parts for each tag set defined in config
  let unionBody = "";

  // 1. Strict Tag Matching
  config.osmTags.forEach(tagCondition => {
    const selector = `[${tagCondition}]`;
    unionBody += `
          node${selector}${around};
          way${selector}${around};
          relation${selector}${around};
        `;
  });

  // 2. Keyword Matching (Fallback)
  // This helps find places that are poorly tagged but represent the business
  // e.g. name="Barbearia do Zé" but tagged as generic shop
  if (config.keywords && config.keywords.length > 0) {
    const keywordRegex = config.keywords.join("|");
    // "name"~"Regex", i (case insensitive)
    const nameSelector = `["name"~"${keywordRegex}",i]`;
    unionBody += `
          node${nameSelector}${around};
          way${nameSelector}${around};
      `;
  }

  const query = `
        [out:json][timeout:90];
        (
          ${unionBody}
        );
        out center ${limit * 3}; 
    `;

  // Retry logic
  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const res = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: "data=" + encodeURIComponent(query) // safest way
      });

      if (res.status === 429) {
        // Rate limited
        await new Promise(r => setTimeout(r, 2000 * (attempts + 1)));
        attempts++;
        continue;
      }

      if (!res.ok) throw new Error(`Overpass Error ${res.status}`);

      const data = await res.json();
      return data.elements.filter((e: any) => e.tags && e.tags.name) as OverpassElement[];

    } catch (e) {
      console.error(`Overpass attempt ${attempts + 1} failed:`, e);
      attempts++;
      if (attempts >= maxAttempts) throw e;
      await new Promise(r => setTimeout(r, 1000));
    }
  }

  return [];
}

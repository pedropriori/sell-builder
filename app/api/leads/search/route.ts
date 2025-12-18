
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { geocodeCity, searchPOIs } from "@/lib/osm";
import { analyzeProspect } from "@/lib/prospecting";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ProspectInput } from "@/lib/input-types";

// Enhanced Input Schema V2
const searchLeadsSchemaV2 = z.object({
  projectId: z.string().optional(),

  // Location
  location: z.object({
    city: z.string().min(2),
    state: z.string().min(2),
    radiusKm: z.coerce.number().min(1).max(50).default(5),
  }),

  // Segment
  segment: z.string().min(1), // e.g. "RESTAURANT"

  // Strategy / Filters (Optional for now, but good to have in schema)
  businessSize: z.enum(["MICRO", "SMALL", "MEDIUM", "LARGE", "ALL"]).default("ALL"),
  salesIntent: z.enum(["SELL_WEBSITE", "SELL_SYSTEM", "SELL_MAINTENANCE", "PARTNERSHIP"]).default("SELL_WEBSITE"),

  limit: z.coerce.number().min(1).max(50).default(10),
});

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    let parsedData;
    if (body.city && !body.location) {
      parsedData = searchLeadsSchemaV2.parse({
        projectId: body.projectId,
        location: {
          city: body.city,
          state: body.state,
          radiusKm: body.limit > 20 ? 10 : 5
        },
        segment: body.type || body.segment,
        limit: body.limit
      });
    } else {
      parsedData = searchLeadsSchemaV2.parse(body);
    }

    const { location, segment, limit, projectId: reqProjectId } = parsedData;

    // 1. Geocode
    const geo = await geocodeCity(location.city, location.state);
    if (!geo) {
      return NextResponse.json({ message: "City not found" }, { status: 404 });
    }

    // 2. Search Strategy: Google Places Priority
    // If not configured, we fallback to OSM.
    let rawResults: any[] = [];
    const GOOGLE_KEY = process.env.GOOGLE_PLACES_API_KEY;

    if (GOOGLE_KEY) {
      try {
        const { searchGooglePlaces } = await import("@/lib/google-places");
        // Query construction uses segment + location for best match
        const query = `${segment} em ${location.city} - ${location.state}`;
        const googleResults = await searchGooglePlaces(query, GOOGLE_KEY, limit);

        rawResults = googleResults.map(p => ({
          type: "node",
          id: 0,
          lat: p.location?.latitude,
          lon: p.location?.longitude,
          tags: {
            name: p.name,
            "addr:street": p.formattedAddress,
            "google_rating": p.rating,
            "google_reviews": p.userRatingCount,
            "website": p.websiteUri,
            "phone": p.nationalPhoneNumber, // formatted
            "google_maps_url": p.googleMapsUri,
            "source": "google",
            "business_status": p.businessStatus
          }
        }));
      } catch (error) {
        console.error("Google Search failed, falling back to OSM", error);
      }
    }

    // Fallback to OSM if Google yielded no results or no key
    if (rawResults.length === 0) {
      console.log("Using OSM Fallback");
      rawResults = await searchPOIs(geo.lat, geo.lon, segment, location.radiusKm, limit);
    }

    // 3. Project Context
    let projectId = reqProjectId;
    if (!projectId) {
      const lastProject = await db.project.findFirst({
        where: { userId: session.id },
        orderBy: { updatedAt: 'desc' }
      });
      if (lastProject) projectId = lastProject.id;
    }

    if (!projectId) {
      return NextResponse.json({ message: "Please create a project first." }, { status: 400 });
    }

    // 4. Score & Filter & Save
    const inputForAnalysis: Partial<ProspectInput> = {
      salesIntent: parsedData.salesIntent as any
    };

    const leadSearch = await db.leadSearch.create({
      data: {
        projectId,
        city: location.city,
        state: location.state,
        establishmentType: segment,
        limit: limit,
        querySnapshot: { ...geo, radiusKm: location.radiusKm, inputs: parsedData },
      }
    });

    const leads = [];

    for (const r of rawResults) {
      if (!r.tags) continue;

      const analysis = analyzeProspect(r.tags, inputForAnalysis);

      if (r.tags.source === "google") {
        analysis.prospectScore = Math.min(100, analysis.prospectScore + 15);
        analysis.tags.push("VERIFIED_GOOGLE");
      }

      const lat = r.lat || r.center?.lat;
      const lon = r.lon || r.center?.lon;

      const savedLead = await db.lead.create({
        data: {
          leadSearchId: leadSearch.id,
          name: analysis.name,
          category: analysis.category,
          address: analysis.address,
          phone: analysis.contacts.phone,
          website: analysis.contacts.website,
          lat: lat || 0,
          lon: lon || 0,

          score: analysis.prospectScore,
          tags: analysis.tags,
          prospectInfo: analysis as any,

          raw: r.tags as any
        }
      });
      leads.push(savedLead);
    }

    leads.sort((a, b) => b.score - a.score);

    return NextResponse.json({ searchId: leadSearch.id, leads });


  } catch (e) {
    console.error(e);
    return NextResponse.json({ message: "Search failed", error: String(e) }, { status: 500 });
  }
}

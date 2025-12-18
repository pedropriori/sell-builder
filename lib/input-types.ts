export interface ProspectInput {
  location: {
    city: string;
    state: string;
    radiusKm: number;
    lat?: number;
    lon?: number;
  };
  segment: string;
  businessSize: "MICRO" | "SMALL" | "MEDIUM" | "LARGE" | "ALL";
  digitalFilters: {
    whatsapp: boolean;
    instagram: boolean;
    hasWebsite: boolean;
    noWebsite: boolean;
  };
  salesIntent: "SELL_WEBSITE" | "SELL_SYSTEM" | "SELL_MAINTENANCE" | "PARTNERSHIP";
  preferredChannel: "WHATSAPP" | "INSTAGRAM" | "EMAIL" | "ANY";
  limit: number;
}

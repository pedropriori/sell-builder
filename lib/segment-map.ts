export type SegmentType =
  | "RESTAURANT"
  | "BURGER"
  | "PIZZA"
  | "COFFEE"
  | "ACAI"
  | "CLINIC"
  | "DENTIST"
  | "GYM"
  | "BEAUTY"
  | "BARBERSHOP"
  | "PETSHOP"
  | "LAW"
  | "REAL_ESTATE"
  | "CONSTRUCTION"
  | "TECH"
  | "OTHER";

interface SegmentConfig {
  label: string;
  osmTags: string[]; // e.g. ["amenity=restaurant", "shop=food"]
  keywords?: string[]; // for fallback text search if needed
}

export const SEGMENT_MAP: Record<SegmentType, SegmentConfig> = {
  RESTAURANT: {
    label: "Restaurante",
    osmTags: ['"amenity"="restaurant"', '"amenity"="food_court"'],
    keywords: ["Restaurante", "Bistrô", "Churrascaria", "Buffet", "Espetinho"]
  },
  BURGER: {
    label: "Hamburgueria",
    osmTags: ['"cuisine"~"burger"', '"amenity"="fast_food"'],
    keywords: ["Burger", "Hamburgueria", "Lanches", "Burguer"]
  },
  PIZZA: {
    label: "Pizzaria",
    osmTags: ['"cuisine"~"pizza"', '"amenity"="restaurant"'],
    keywords: ["Pizzaria", "Pizza"]
  },
  COFFEE: {
    label: "Café / Padaria",
    osmTags: ['"amenity"~"cafe|bakery"', '"shop"="bakery"'],
    keywords: ["Café", "Padaria", "Confeitaria", "Pães", "Bolo"]
  },
  ACAI: {
    label: "Açaí / Sorveteria",
    osmTags: ['"amenity"="ice_cream"', '"shop"="ice_cream"'],
    keywords: ["Açaí", "Sorvete", "Sorveteria", "Gelato"]
  },
  CLINIC: {
    label: "Clínica / Médico",
    osmTags: ['"amenity"~"clinic|doctors|hospital"', '"healthcare"="doctor"'],
    keywords: ["Clínica", "Médico", "Doutor", "Saúde", "Consultório"]
  },
  DENTIST: {
    label: "Dentista",
    osmTags: ['"amenity"="dentist"', '"healthcare"="dentist"'],
    keywords: ["Dentista", "Odonto", "Consultório Odontológico"]
  },
  GYM: {
    label: "Academia",
    osmTags: ['"leisure"~"fitness_centre|sports_centre"', '"sport"="fitness"'],
    keywords: ["Academia", "Fitness", "Crossfit", "Musculação", "Treino"]
  },
  BEAUTY: {
    label: "Salão de Beleza",
    osmTags: ['"shop"="beauty"', '"leisure"="tanning_salon"', '"shop"="cosmetics"'],
    keywords: ["Beleza", "Salão", "Estética", "Manicure", "Pedicure", "Sobrancelha", "Cabelo", "Cabeleireiro"]
  },
  BARBERSHOP: {
    label: "Barbearia",
    osmTags: ['"shop"="hairdresser"'],
    keywords: ["Barbearia", "Barber", "Cortes"]
  },
  PETSHOP: {
    label: "Pet Shop/Vet",
    osmTags: ['"shop"="pet"', '"amenity"="veterinary"'],
    keywords: ["Pet", "Petshop", "Veterinário", "Banho e Tosa", "Ração"]
  },
  LAW: {
    label: "Advocacia",
    osmTags: ['"office"="lawyer"'],
    keywords: ["Advocacia", "Advogado", "Jurídico", "Lei"]
  },
  REAL_ESTATE: {
    label: "Imobiliária",
    osmTags: ['"office"="estate_agent"'],
    keywords: ["Imobiliária", "Imóveis", "Corretor"]
  },
  CONSTRUCTION: {
    label: "Construção / Arquitetura",
    osmTags: ['"office"="architect"', '"shop"="hardware"', '"craft"="builder"'],
    keywords: ["Construção", "Arquitetura", "Engenharia", "Obra", "Material de Construção"]
  },
  TECH: {
    label: "Tecnologia / TI",
    osmTags: ['"office"="it"', '"office"="web_design"'],
    keywords: ["Tecnologia", "Software", "Sistemas", "Informática", "Computador"]
  },
  OTHER: {
    label: "Outros",
    osmTags: ['"amenity"~"business_centre|coworking"'],
    keywords: ["Empresa", "Loja", "Comércio"]
  }
};

export function getOsmQueryForSegment(segment: SegmentType): string {
  const config = SEGMENT_MAP[segment] || SEGMENT_MAP.OTHER;
  // Join with OR logic for OSM. 
  // Usually for Overpass we put them in separate statements or regex. 
  // Simpler approach: return the main one or a composed regex if simple.
  // Given the structure, we will return a generic string to inject into the query
  // Example: ["amenity"="restaurant"] or ["amenity"~"restaurant|cafe"]

  // If multiple strictly different keys (e.g. amenity vs shop), we might need complex query
  // For MVP we just take the first one or we can assume the caller handles arrays.
  // Let's improve: return array of selector strings.
  return config.osmTags.map(t => `[${t}]`).join("");
}

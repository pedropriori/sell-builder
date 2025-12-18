
import { ProspectInput } from "./input-types";

export interface ProspectData {
  name: string;
  category: string;
  address: string;
  contacts: {
    phone: string | null;
    whatsapp: boolean;
    email: string | null;
    website: string | null;
    instagram: string | null;
    googleMapsUrl: string | null;
  };
  digitalPresence: {
    hasWebsite: boolean;
    hasInstagram: boolean;
    hasWhatsApp: boolean;
  };
  reputation: {
    rating: number;
    reviewCount: number;
  };
  businessSignals: {
    estimatedSize: "micro" | "small" | "medium" | "large";
    likelyIndependent: boolean;
    franchise: boolean;
  };
  prospectScore: number;
  recommendedApproach: string;
  approachReason: string;
  approachTemplate: string;
  tags: string[];
}

const CHAIN_KEYWORDS = ["Shopping", "Rede", "Grupo", "Franquia", "McDonald's", "Burger King", "Subway", "Smart Fit", "Carrefour", "Pão de Açúcar", "Unimed"];

export function analyzeProspect(raw: any, input?: Partial<ProspectInput>): ProspectData {
  const tags = raw;
  const name = tags.name || "Unknown";

  // 1. Extraction & Normalization
  let phone = tags.phone || tags["contact:phone"] || tags["contact:mobile"] || tags["mobile"] || null;
  let website = tags.website || tags["contact:website"] || tags["url"] || null;
  let email = tags.email || tags["contact:email"] || null;
  let instagram = tags["contact:instagram"] || (website && website.includes("instagram.com") ? website : null) || null;

  // Infer Instagram from Name if missing (low confidence, purely for suggestion)
  // For now, let's strictly stick to data or high confidence inference.

  // Clean phone
  if (phone) phone = phone.replace(/[^\d+]/g, "");

  // WhatsApp heuristic
  const hasWhatsApp = phone ? (phone.length >= 10 && phone.length <= 13) : false; // basic BR logic

  const hasWebsite = !!website;
  const hasInstagram = !!instagram;

  // 2. Business Signals
  const isChain = CHAIN_KEYWORDS.some(k => name.toLowerCase().includes(k.toLowerCase()));
  const likelyIndependent = !isChain;

  let size: "micro" | "small" | "medium" | "large" = "small";
  if (isChain) size = "large";
  else if (!hasWebsite && !hasInstagram && hasWhatsApp) size = "micro";
  else if (hasWebsite && hasInstagram) size = "medium";

  // 3. Scoring Engine (V2)
  let score = 50; // Base score

  // Channel availablility
  if (hasWhatsApp) score += 20;
  if (phone && !hasWhatsApp) score += 10;
  if (hasInstagram) score += 10;

  // Intent based scoring
  const intent = input?.salesIntent || "SELL_WEBSITE";

  if (intent === "SELL_WEBSITE") {
    if (!hasWebsite) score += 20; // Opportunity!
    else score -= 10; // Already has it
  } else if (intent === "SELL_SYSTEM") {
    if (size === "medium" || size === "small") score += 15; // Sweet spot
    if (isChain) score -= 20; // Hard to sell to big chains
  } else if (intent === "SELL_MAINTENANCE") {
    if (hasWebsite) score += 20;
  }

  // Google Data Signals
  const googleRating = parseFloat(tags.google_rating || "0");
  const googleReviews = parseInt(tags.google_reviews || "0", 10);

  if (googleReviews > 5) score += 5; // Has some validation
  if (googleRating >= 4.5 && googleReviews > 10) score += 15; // High Quality Business
  if (googleReviews > 50) score += 10; // High Traffic / Popular
  if (googleRating > 0 && googleRating < 3.5) score -= 10; // Bad reputation? Might be hard client.

  // General Hygiene
  if (likelyIndependent) score += 10;
  if (!phone && !website && !instagram) score -= 40; // Ghost lead

  score = Math.max(0, Math.min(100, score));

  // 4. Recommendations & Templates
  let approach = "Cold Call";
  let reason = "Direct contact needed.";
  let template = "";

  if (hasWhatsApp) {
    approach = "WhatsApp";
    reason = "High conversion channel.";

    if (intent === "SELL_WEBSITE") {
      template = `Olá! Vi que a *${name}* é referência na região, mas não encontrei um site oficial. Criar um site profissional pode aumentar muito sua autoridade. Teria interesse em uma prévia gratuita?`;
    } else {
      template = `Olá! Vi que o *${name}* tem uma operação bem ativa. Trabalho com sistemas de automação para ${tags.amenity || 'sua área'} que reduzem custos. Posso enviar um vídeo de 1 min?`;
    }

  } else if (hasInstagram) {
    approach = "Instagram DM";
    reason = "Socially active.";
    template = `Olá equipe ${name}! Admiro o trabalho de vocês. Percebi uma oportunidade para melhorarem a conversão de clientes vindo do Instagram...`;
  } else if (hasWebsite) {
    approach = "Email / Form";
    reason = "Professional channel.";
    template = `Prezados da ${name}, analisei seu site e vi potencial de melhoria em SEO e performance...`;
  }

  // Tags
  const computedTags = [];
  if (size === "micro") computedTags.push("MICRO");
  if (size === "large") computedTags.push("BIG PLAYER");
  if (likelyIndependent) computedTags.push("INDEPENDENT");
  if (hasWhatsApp) computedTags.push("WHATSAPP");
  if (!hasWebsite) computedTags.push("NO WEBSITE");
  if (score > 80) computedTags.push("HOT LEAD");

  return {
    name,
    category: tags.amenity || tags.shop || tags.leisure || tags.office || "Unknown",
    address: `${tags["addr:street"] || ""} ${tags["addr:housenumber"] || ""} ${tags["addr:suburb"] || ""}`.trim(),
    contacts: {
      phone,
      whatsapp: hasWhatsApp,
      email,
      website,
      instagram,
      googleMapsUrl: tags.google_maps_url || null
    },
    digitalPresence: {
      hasWebsite,
      hasInstagram,
      hasWhatsApp
    },
    reputation: {
      rating: googleRating,
      reviewCount: googleReviews
    },
    businessSignals: {
      estimatedSize: size,
      likelyIndependent,
      franchise: isChain
    },
    prospectScore: score,
    recommendedApproach: approach,
    approachReason: reason,
    approachTemplate: template,
    tags: computedTags
  };
}

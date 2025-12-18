import Handlebars from "handlebars";
import { db } from "@/lib/db";

// Register generic helpers
Handlebars.registerHelper("bulletList", (items: string[]) => {
  if (!items || !Array.isArray(items)) return "";
  return items.map((item) => `- ${item}`).join("\n");
});

export async function renderPrompt(
  templateKey: string,
  variables: Record<string, any>
) {
  const template = await db.promptTemplate.findUnique({
    where: { key: templateKey },
  });

  if (!template) {
    throw new Error(`Template ${templateKey} not found`);
  }

  const compiled = Handlebars.compile(template.body);
  const rendered = compiled(variables);

  return rendered;
}

export const APP_TYPES = [
  { value: "DELIVERY", label: "Sistema de Delivery" },
  { value: "BOOKING", label: "Agenda de Horários" },
  { value: "MENU", label: "Cardápio Digital" },
  { value: "CRM", label: "CRM Simples" },
  { value: "QUOTES", label: "Sistema de Orçamentos" },
  { value: "SHOWCASE", label: "Vitrine de Serviços" },
  { value: "ECOMMERCE", label: "E-commerce" },
  { value: "NEWS", label: "Portal de Notícias" },
];

export const NICHES = [
  { value: "RESTAURANT", label: "Restaurantes" },
  { value: "NB_ICECREAM", label: "Gelatos (Açateria/Sorveteria)" },
  { value: "ESTHETICS", label: "Clínicas de Estética" },
  { value: "GYM", label: "Academias" },
  { value: "SERVICES", label: "Empresas de Serviços" },
  { value: "PETSHOP", label: "Petshop" },
  { value: "BURGER", label: "Hamburguerias" },
  { value: "SKEWERS", label: "Espetinhos" },
  { value: "DENTAL", label: "Clínicas Odontológicas" },
  { value: "BEAUTY", label: "Salões de Beleza" },
  { value: "RETAIL", label: "Lojas de Varejo" },
  { value: "LAW", label: "Área de Advocacia" },
];

export const COLOR_SCHEMES = [
  { value: "DARK", label: "Mais Escuro" },
  { value: "LIGHT", label: "Mais Claro" },
  { value: "BLUE", label: "Focado em Azul" },
  { value: "GOLD", label: "Toque de Dourado" },
  { value: "GREEN", label: "Verde Natural" },
  { value: "PURPLE", label: "Roxo Premium" },
];

export const FEATURES_OPTIONS = [
  "Cadastro de Clientes",
  "Cardápio Digital",
  "Sistema de Pedidos",
  "Notificações por E-mail",
  "Dashboard Administrativo",
  "Cadastro de Produtos/Serviços",
  "Agendamento Online",
  "Sistema de Pagamentos",
  "Notificações por Whatsapp",
  "Relatórios e Análises",
];

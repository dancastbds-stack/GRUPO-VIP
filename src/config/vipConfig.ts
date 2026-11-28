/**
 * Central configuration for the Via Casa VIP WhatsApp Landing Page.
 * Replace WHATSAPP_GROUP_LINK with the official WhatsApp group invite URL before publishing.
 */
export const WHATSAPP_GROUP_LINK =
  'https://chat.whatsapp.com/D7kLpzb3rpSKjNKFrXP3io?s=sw&p=i&iam=2';

/**
 * Official tracking IDs (leave empty until provided by Meta Events Manager / GA4).
 * Can be set via environment variables (VITE_META_PIXEL_ID / VITE_GA4_MEASUREMENT_ID)
 * or directly here when deploying.
 */
export const META_PIXEL_ID: string =
  import.meta.env.VITE_META_PIXEL_ID?.trim() || '1872606213869484';
export const GA4_MEASUREMENT_ID: string =
  import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() ?? '';

export const BRAND_INFO = {
  storeName: 'Via Casa – O Centro da Construção',
  legalName: 'Centro da Construção Ltda.',
  campaignName: 'VIA CASA VIP',
  tagline: 'O Centro da Construção',
  streetAddress: 'Av. José João Rodrigues, 1160',
  neighborhood: 'Fausto Pinto da Fonseca I',
  cityState: 'Nova Serrana – MG',
  cep: '35523-216',
  fullAddress: 'Av. José João Rodrigues, 1160 · Fausto Pinto da Fonseca I · Nova Serrana – MG · CEP 35523-216',
  phone: '(37) 3234-1633',
  phoneHref: 'tel:+553732341633',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Jos%C3%A9+Jo%C3%A3o+Rodrigues%2C+1160+-+Fausto+Pinto+da+Fonseca+I%2C+Nova+Serrana+-+MG%2C+35523-216',
  instagramHandle: '@VIACASAMG',
  instagramUrl: 'https://www.instagram.com/viacasamg/',
  logoSrc: '/assets/aistudio/Logo_png_0dcb8dca.png',
  aboutSummary:
    'Com tradição consolidada no Centro-Oeste Mineiro, a Via Casa reúne em Nova Serrana um portfólio completo para cada etapa da sua obra — de pisos, porcelanatos e revestimentos a tintas, louças sanitárias, metais, cubas e acabamentos em geral.',
} as const;

/**
 * Configuración central del sitio.
 * Todos los datos variables (nombre, contacto, redes, localización…)
 * se modifican aquí. Las variables de entorno tienen prioridad cuando existen.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.argiarquitectura.com").replace(/\/$/, "");

export const siteConfig = {
  name: "ARGI",
  fullName: "ARGI Arquitectura + Consultoría",
  legalName: "ARGI Arquitectura y Consultoría S.L.",
  /** CIF/NIF para el aviso legal (pendiente de completar). */
  taxId: "B-00000000",
  tagline: "Arquitectura + Consultoría",
  description:
    "Estudio de arquitectura y consultoría técnica en Balmaseda (Bizkaia). Proyectos, rehabilitación de edificios, reformas, dirección de obra y asistencia técnica para particulares, comunidades, empresas y administraciones.",
  url: siteUrl,
  locale: "es_ES",

  /** Localización (se usa en textos, SEO local y datos estructurados). */
  location: {
    locality: "Balmaseda",
    province: "Bizkaia",
    region: "País Vasco",
    area: "Enkarterri",
    country: "ES",
    countryName: "España",
    street: "Calle Correría, 0",
    postalCode: "48800",
    /** Coordenadas aproximadas para datos estructurados. */
    geo: { lat: 43.1931, lng: -3.1958 },
  },

  contact: {
    phone: "+34 946 000 000",
    phoneHref: "+34946000000",
    email: "info@argiarquitectura.com",
    hours: [
      { days: "Lunes a jueves", time: "8:30 – 14:00 · 15:30 – 18:30" },
      { days: "Viernes", time: "8:30 – 14:30" },
    ],
    /** Formato schema.org para los horarios. */
    openingHoursSpec: [
      { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:30", closes: "14:00" },
      { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "15:30", closes: "18:30" },
      { dayOfWeek: ["Friday"], opens: "08:30", closes: "14:30" },
    ],
  },

  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "34600000000",
    message: "Hola, me gustaría obtener información sobre vuestros servicios.",
  },

  /** Deja una red en cadena vacía ("") para ocultarla. */
  social: {
    instagram: "https://www.instagram.com/argiarquitectura",
    facebook: "https://www.facebook.com/argiarquitectura",
    linkedin: "https://www.linkedin.com/company/argiarquitectura",
    youtube: "",
  },

  maps: {
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    /** Texto de búsqueda que se muestra en el mapa. */
    query: "Balmaseda, Bizkaia",
  },

  foundedYear: 2008,
} as const;

export type SiteConfig = typeof siteConfig;

export const fullAddress = `${siteConfig.location.street}, ${siteConfig.location.postalCode} ${siteConfig.location.locality}, ${siteConfig.location.province}`;

export function whatsappHref(message: string = siteConfig.whatsapp.message) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const mainNav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Entorno", href: "/entorno" },
  { label: "Sobre nosotros", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const legalNav = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Política de privacidad", href: "/politica-privacidad" },
  { label: "Política de cookies", href: "/politica-cookies" },
] as const;

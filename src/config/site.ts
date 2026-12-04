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
    street: "La Magdalena Ibilbidea, 17",
    postalCode: "48800",
    /** Coordenadas aproximadas para datos estructurados. */
    geo: { lat: 43.1931, lng: -3.1958 },
  },

  contact: {
    phone: "946 05 51 26",
    phoneHref: "+34946055126",
    email: "argiarquitectura@argiarquitectura.com",
    /** Resumen del horario (bloques de contacto y páginas de servicio). */
    hours: [
      { days: "Lunes, miércoles y viernes", time: "9:00 – 14:00" },
      { days: "Martes y jueves", time: "9:00 – 14:00 · 15:30 – 18:00" },
      { days: "Sábado y domingo", time: "Cerrado" },
    ],
    /** Horario día a día (página de contacto). */
    weekly: [
      { day: "Lunes", time: "9:00 – 14:00" },
      { day: "Martes", time: "9:00 – 14:00 · 15:30 – 18:00" },
      { day: "Miércoles", time: "9:00 – 14:00" },
      { day: "Jueves", time: "9:00 – 14:00 · 15:30 – 18:00" },
      { day: "Viernes", time: "9:00 – 14:00" },
      { day: "Sábado", time: "Cerrado" },
      { day: "Domingo", time: "Cerrado" },
    ],
    hoursNote: "El horario puede variar en días festivos.",
    /** Formato schema.org para los horarios. */
    openingHoursSpec: [
      { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "14:00" },
      { dayOfWeek: ["Tuesday", "Thursday"], opens: "15:30", closes: "18:00" },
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
    /** Texto de búsqueda del mapa. Vacío = se usa la dirección del estudio. */
    query: "",
  },

  foundedYear: 2015,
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

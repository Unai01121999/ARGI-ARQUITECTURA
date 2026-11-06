import type { Metadata } from "next";
import { absoluteUrl, fullAddress, siteConfig } from "@/config/site";
import ogDefault from "@/assets/img/hero-casa-madera.webp";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Ruta de imagen absoluta o importada para Open Graph. */
  image?: { src: string; width: number; height: number; alt?: string };
  type?: "website" | "article";
  noIndex?: boolean;
}

/** Genera metadatos coherentes (canonical, Open Graph, Twitter) para cada página. */
export function pageMetadata({ title, description, path, image, type = "website", noIndex }: PageMetaInput): Metadata {
  const img = image ?? { src: ogDefault.src, width: ogDefault.width, height: ogDefault.height, alt: siteConfig.fullName };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: siteConfig.locale,
      siteName: siteConfig.fullName,
      url: path,
      title,
      description,
      images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt ?? title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img.src] },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

/** Datos estructurados del estudio (SEO local). */
export function organizationJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": absoluteUrl("/#estudio"),
    name: siteConfig.fullName,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl(ogDefault.src),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    foundingDate: String(siteConfig.foundedYear),
    priceRange: "€€",
    knowsAbout: [
      "Arquitectura",
      "Rehabilitación de edificios",
      "Reformas integrales",
      "Inspección Técnica de Edificios",
      "Accesibilidad",
      "Licencias de actividad",
      "Dirección de obra",
      "Consultoría técnica",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.location.street,
      postalCode: siteConfig.location.postalCode,
      addressLocality: siteConfig.location.locality,
      addressRegion: siteConfig.location.province,
      addressCountry: siteConfig.location.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: siteConfig.location.geo.lat, longitude: siteConfig.location.geo.lng },
    areaServed: [
      { "@type": "AdministrativeArea", name: siteConfig.location.area },
      { "@type": "AdministrativeArea", name: siteConfig.location.province },
    ],
    openingHoursSpecification: siteConfig.contact.openingHoursSpec.map((o) => ({ "@type": "OpeningHoursSpecification", ...o })),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
    sameAs,
  };
}

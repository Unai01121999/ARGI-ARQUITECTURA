import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "monthly"],
    ["/servicios", 0.9, "monthly"],
    ["/proyectos", 0.9, "weekly"],
    ["/sobre-nosotros", 0.7, "yearly"],
    ["/contacto", 0.8, "yearly"],
    ["/entorno", 0.5, "yearly"],
    ["/aviso-legal", 0.1, "yearly"],
    ["/politica-privacidad", 0.1, "yearly"],
    ["/politica-cookies", 0.1, "yearly"],
  ];
  return [
    ...staticRoutes.map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority })),
    ...services.map((s) => ({ url: absoluteUrl(`/servicios/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...projects.map((p) => ({
      url: absoluteUrl(`/proyectos/${p.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [absoluteUrl(p.cover.src.src)],
    })),
  ];
}

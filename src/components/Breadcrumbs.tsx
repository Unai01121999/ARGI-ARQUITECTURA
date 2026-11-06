import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/config/site";
import { JsonLd } from "./JsonLd";

export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const all = [{ label: "Inicio", href: "/" }, ...items];
  const color = tone === "light" ? "text-white/70" : "text-body";
  const current = tone === "light" ? "text-white" : "text-ink";
  const hover = tone === "light" ? "hover:text-white" : "hover:text-brand";
  return (
    <>
      <nav aria-label="Ruta de navegación" className={`text-[0.78rem] ${color}`}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={`font-medium ${current}`}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={`underline-offset-4 transition-colors hover:underline ${hover}`}>
                      {c.label}
                    </Link>
                    <ChevronRight className="size-3.5 opacity-60" aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: absoluteUrl(c.href),
          })),
        }}
      />
    </>
  );
}

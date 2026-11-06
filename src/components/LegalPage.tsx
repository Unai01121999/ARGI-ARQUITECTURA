import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero size="sm" title={title} eyebrow="Información legal" breadcrumbs={[{ label: title, href: path }]} />
      <section className="section pt-14 sm:pt-16">
        <div className="container-site">
          <div className="prose-site max-w-3xl leading-relaxed">
            <p className="text-sm text-body/80">Última actualización: {updated}</p>
            <div className="mt-6 rounded-[4px] border border-amber-200 bg-amber-50 p-5 text-[0.9rem] text-ink">
              Texto base orientativo. Antes de publicar la web, revisa y completa este documento con los datos reales de la empresa y,
              si es posible, con asesoramiento jurídico.
            </div>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

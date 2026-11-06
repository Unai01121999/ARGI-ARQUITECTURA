import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { services } from "@/data/services";

export default function NotFound() {
  return (
    <>
      <PageHero size="sm" title="Página no encontrada" eyebrow="Error 404" intro="La página que buscas no existe o ha cambiado de dirección." breadcrumbs={[{ label: "Página no encontrada", href: "/404" }]}>
        <div className="mt-9 flex flex-col gap-3 xs:flex-row">
          <Link href="/" className="btn btn-light">
            Volver al inicio <ArrowRight />
          </Link>
          <Link href="/contacto" className="btn btn-outline-light">
            Contactar
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container-site">
          <h2 className="eyebrow">Quizá te interese</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[...services.map((s) => ({ href: `/servicios/${s.slug}`, label: s.name })), { href: "/proyectos", label: "Proyectos" }, { href: "/sobre-nosotros", label: "Sobre nosotros" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-arrow min-h-11">
                  {l.label} <ArrowRight aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

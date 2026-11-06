"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav, siteConfig, whatsappHref } from "@/config/site";
import { services } from "@/data/services";
import { Logo } from "./Logo";
import { ServiceIcon } from "./ServiceIcon";
import { WhatsAppIcon } from "./BrandIcons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Estado "sólido" al desplazarse
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar menús al cambiar de página
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setServicesOpen(false);
  }

  // Menú móvil: bloquear scroll, cerrar con Escape y mantener el foco dentro
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panel) {
        const items = panel.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkTone = solid ? "text-ink hover:text-brand" : "text-white/90 hover:text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ease-soft print:hidden ${
        open
          ? "bg-white"
          : solid
            ? "bg-white/95 shadow-[0_1px_0_rgba(29,48,54,0.08),0_8px_30px_-12px_rgba(29,48,54,0.18)] backdrop-blur-md"
            : "bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-[3px] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-brand"
      >
        Saltar al contenido
      </a>
      <div className={`container-site flex items-center justify-between transition-[height] duration-500 ease-soft ${solid ? "h-[72px]" : "h-[84px] lg:h-[96px]"}`}>
        <Logo tone={solid ? "dark" : "light"} />

        {/* Navegación de escritorio */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) =>
              item.href === "/servicios" ? (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      className={`relative py-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors ${linkTone}`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                      <ActiveBar active={isActive(item.href)} solid={solid} />
                    </Link>
                    <button
                      type="button"
                      className={`-mr-1 rounded p-1 transition-colors ${linkTone}`}
                      aria-expanded={servicesOpen}
                      aria-controls="submenu-servicios"
                      aria-label="Mostrar servicios"
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      <ChevronDown className={`size-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  <div
                    id="submenu-servicios"
                    className={`absolute top-full left-1/2 w-[340px] -translate-x-1/2 pt-4 transition-all duration-300 ease-soft ${
                      servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                    }`}
                  >
                    <ul className="rounded-[4px] border border-line bg-white p-2 shadow-[0_24px_50px_-20px_rgba(29,48,54,0.35)]">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/servicios/${s.slug}`}
                            className="flex items-center gap-3.5 rounded-[3px] px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-mist hover:text-brand"
                            onClick={() => setServicesOpen(false)}
                            onBlur={(e) => {
                              if (!e.currentTarget.closest("#submenu-servicios")?.contains(e.relatedTarget as Node)) setServicesOpen(false);
                            }}
                          >
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-[3px] bg-brand-50 text-brand">
                              <ServiceIcon icon={s.icon} className="size-[18px]" />
                            </span>
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative py-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors ${linkTone}`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <ActiveBar active={isActive(item.href)} solid={solid} />
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link href="/contacto#formulario" className={`btn min-h-11 px-5 ${solid ? "btn-primary" : "btn-light"}`}>
            Pedir presupuesto
          </Link>
        </nav>

        {/* Botón hamburguesa */}
        <button
          ref={toggleRef}
          type="button"
          className={`-mr-2 flex size-12 items-center justify-center rounded-[3px] transition-colors lg:hidden ${solid ? "text-ink" : "text-white"}`}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        ref={panelRef}
        className={`fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white transition-all duration-500 ease-soft lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Navegación móvil" className="container-site flex min-h-full flex-col pt-4 pb-10">
          <ul className="divide-y divide-line border-b border-line">
            {mainNav.map((item, i) => (
              <li key={item.href} style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }} className={`transition-all duration-500 ease-soft ${open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
                <Link
                  href={item.href}
                  className={`flex items-center justify-between py-4 font-display text-[1.6rem] font-medium ${isActive(item.href) ? "text-brand" : "text-ink"}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  <ArrowRight className="size-5 text-brand" aria-hidden />
                </Link>
                {item.href === "/servicios" && (
                  <ul className="grid grid-cols-1 gap-1 pb-4 xs:grid-cols-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/servicios/${s.slug}`} className="flex min-h-11 items-center gap-2.5 rounded-[3px] bg-mist px-3 py-2 text-sm font-medium text-ink">
                          <ServiceIcon icon={s.icon} className="size-4 shrink-0 text-brand" />
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="/contacto#formulario" className="btn btn-primary w-full">
              Pedir presupuesto <ArrowRight />
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="btn btn-outline w-full px-3">
                <Phone /> Llamar
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full px-3">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
          <p className="mt-auto pt-10 text-sm text-body">
            {siteConfig.fullName} · {siteConfig.location.locality}, {siteConfig.location.province}
          </p>
        </nav>
      </div>
    </header>
  );
}

function ActiveBar({ active, solid }: { active: boolean; solid: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left transition-transform duration-500 ease-soft ${solid ? "bg-brand" : "bg-white"} ${
        active ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );
}

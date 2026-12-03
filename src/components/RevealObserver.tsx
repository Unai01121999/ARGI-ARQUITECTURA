"use client";

import { useEffect } from "react";

/**
 * Observa todos los elementos con [data-reveal] (incluidos los que se
 * añadan después, p. ej. al filtrar proyectos o al navegar) y les añade
 * la clase .is-visible cuando entran en pantalla. Las animaciones solo
 * se aplican si el usuario no ha pedido reducir el movimiento (ver CSS).
 */
export function RevealObserver() {
  useEffect(() => {
    // Indica al script de <head> que JS funciona; si no llegara a ejecutarse,
    // ese script quita la clase .js y el contenido se muestra sin animación.
    document.documentElement.classList.add("reveal-ready");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const observeAll = () =>
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

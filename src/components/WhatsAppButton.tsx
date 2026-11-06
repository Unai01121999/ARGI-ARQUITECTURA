import { whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "./BrandIcons";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-[#1ebe5b] sm:right-6 sm:bottom-6 print:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="size-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden rounded-[3px] bg-ink px-3 py-2 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 lg:block">
        ¿Hablamos por WhatsApp?
      </span>
    </a>
  );
}

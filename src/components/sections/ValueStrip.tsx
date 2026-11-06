import { Expand, Settings, ShieldCheck, Handshake } from "lucide-react";

const values = [
  { Icon: Expand, title: "Experiencia", text: "En todo tipo de proyectos" },
  { Icon: ShieldCheck, title: "Rigor técnico", text: "Soluciones seguras y realistas" },
  { Icon: Settings, title: "Gestión integral", text: "Del estudio a la ejecución" },
  { Icon: Handshake, title: "Trato directo", text: "Un equipo comprometido" },
];

export function ValueStrip() {
  return (
    <section aria-label="Nuestros compromisos" className="border-y border-line bg-white">
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {values.map(({ Icon, title, text }) => (
          <li key={title} className="flex items-center gap-4">
            <Icon className="size-8 shrink-0 text-brand" strokeWidth={1.3} aria-hidden />
            <div>
              <p className="text-[0.88rem] font-semibold text-ink">{title}</p>
              <p className="text-[0.78rem] leading-snug">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

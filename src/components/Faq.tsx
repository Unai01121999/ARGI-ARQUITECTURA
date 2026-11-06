import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/data/services";
import { JsonLd } from "./JsonLd";

/** Preguntas frecuentes accesibles (details/summary, sin JavaScript) + datos FAQPage. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-[1.08rem] font-medium text-ink transition-colors hover:text-brand">
              {f.question}
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-all duration-300 group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white">
                <Plus className="size-4" aria-hidden />
              </span>
            </summary>
            <p className="max-w-3xl pr-12 pb-6 leading-relaxed">{f.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
    </>
  );
}

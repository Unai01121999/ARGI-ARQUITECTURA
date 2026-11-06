import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** "split": título a la izquierda e introducción a la derecha (como en la referencia). */
  layout?: "split" | "stack" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  id?: string;
  action?: ReactNode;
}

export function SectionHeading({ eyebrow, title, intro, layout = "split", tone = "dark", as: Tag = "h2", id, action }: Props) {
  const titleColor = tone === "light" ? "text-white" : "text-ink";
  const introColor = tone === "light" ? "text-white/80" : "text-body";
  const eyebrowColor = tone === "light" ? "text-white/70" : "";

  if (layout === "split") {
    return (
      <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          {eyebrow && <p className={`eyebrow mb-4 ${eyebrowColor}`}>{eyebrow}</p>}
          <Tag id={id} className={`h-section ${titleColor}`}>
            {title}
          </Tag>
        </div>
        {(intro || action) && (
          <div className={`lg:col-span-5 lg:pb-1.5 ${introColor}`}>
            {intro && <div className="max-w-md text-[0.98rem] leading-relaxed lg:ml-auto">{intro}</div>}
            {action && <div className="mt-4 lg:text-right">{action}</div>}
          </div>
        )}
      </div>
    );
  }
  return (
    <div data-reveal className={layout === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className={`eyebrow mb-4 ${eyebrowColor}`}>{eyebrow}</p>}
      <Tag id={id} className={`h-section ${titleColor}`}>
        {title}
      </Tag>
      {intro && <div className={`lead mt-5 ${introColor}`}>{intro}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

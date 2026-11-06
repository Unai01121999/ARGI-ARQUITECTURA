"use client";

import { useEffect, useMemo, useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = "todos" | ProjectCategory;

/** Cuadrícula de proyectos con filtros por tipo (sincronizados con ?tipo= en la URL). */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("todos");

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tipo");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura inicial de la URL tras la hidratación
    if (t && t in projectCategories) setFilter(t as Filter);
  }, []);

  const select = (f: Filter) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "todos") url.searchParams.delete("tipo");
    else url.searchParams.set("tipo", f);
    window.history.replaceState(null, "", url);
  };

  const available = useMemo(() => {
    const used = new Set(projects.map((p) => p.category));
    return (Object.keys(projectCategories) as ProjectCategory[]).filter((c) => used.has(c));
  }, [projects]);

  const visible = filter === "todos" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filtrar proyectos por tipo" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["todos", ...available] as Filter[]).map((f) => {
          const active = filter === f;
          const count = f === "todos" ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => select(f)}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[0.82rem] font-medium whitespace-nowrap transition-all duration-300 ${
                active ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand hover:text-brand"
              }`}
            >
              {f === "todos" ? "Todos" : projectCategories[f]}
              <span className={`text-[0.72rem] ${active ? "text-white/75" : "text-body/70"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} proyectos mostrados
      </p>

      <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <li key={p.slug} className="relative">
            <ProjectCard project={p} index={i} headingLevel="h2" reveal={false} />
          </li>
        ))}
      </ul>
    </div>
  );
}

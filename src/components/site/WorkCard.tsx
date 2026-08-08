import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/site";
import { Chip } from "./primitives";

export function WorkCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-elevated">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} — ${project.subtitle}`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-end p-6">
            <span
              className={`font-display leading-[0.95] tracking-tight text-foreground/25 ${large ? "text-5xl" : "text-3xl"}`}
            >
              {project.name}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h3 className={large ? "text-2xl md:text-3xl" : "text-xl"}>{project.name}</h3>
            <p className="label-mono mt-1 text-muted-foreground">{project.subtitle}</p>
          </div>
          <span className="label-mono text-muted-foreground">{project.year}</span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, large ? 5 : 3).map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <span className="label-mono inline-flex items-center gap-1 text-primary md:opacity-0 transition-opacity group-hover:opacity-100 font-medium">
            Case study <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
          </span>
        </div>
      </div>
    </Link>
  );
}
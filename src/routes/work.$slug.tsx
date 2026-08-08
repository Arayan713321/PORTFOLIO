import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Code2, ShieldAlert, Cpu, CheckCircle2, SlidersHorizontal, Image as ImageIcon } from "lucide-react";
import { Container, Chip, Reveal } from "@/components/site/primitives";
import { PROJECTS, type Project } from "@/data/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.name} — Case Study | Arayan Kumar Shaw`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <Container className="py-40 text-center">
      <h1 className="text-3xl font-display">Project case study not found</h1>
      <Link to="/work" className="mt-6 inline-block text-sm underline underline-offset-4">
        Back to all projects
      </Link>
    </Container>
  );
}

function SectionHeader({ icon: Icon, title }: { icon: any; title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border pb-3 mb-4">
      <Icon className="size-4 text-primary" strokeWidth={2} />
      <h3 className="label-mono text-primary">{title}</h3>
    </div>
  );
}

export function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };

  return (
    <article className="pt-32 pb-24 md:pt-40">
      <Container>
        <Link
          to="/work"
          className="label-mono inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-3.5" strokeWidth={1.75} /> All Projects
        </Link>

        {/* Header & Overview */}
        <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <span className="label-mono text-primary">{project.category}</span>
          <span className="label-mono text-muted-foreground">{project.year}</span>
        </div>
        
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.04em] font-semibold text-foreground">
          {project.name}
        </h1>
        <p className="mt-3 label-mono text-muted-foreground">{project.subtitle}</p>
        
        <div className="mt-6 max-w-3xl rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <p className="label-mono text-primary mb-2">Overview</p>
          <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">{project.summary}</p>
        </div>

        {/* Tech Stack */}
        <div className="mt-8">
          <p className="label-mono text-muted-foreground mb-3">Tech Stack & Infrastructure</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </div>

        {/* External Links */}
        {(project.github || project.live) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Visit Live Site <ArrowUpRight className="size-4" strokeWidth={2} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-surface"
              >
                <Github className="size-4" strokeWidth={1.75} /> View Source Code
              </a>
            )}
          </div>
        )}

        {/* Screenshot preview */}
        {project.image && (
          <Reveal className="mt-12">
            <SectionHeader icon={ImageIcon} title="Screenshots & Interface Preview" />
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              <img
                src={project.image}
                alt={`${project.name} interface preview`}
                className="w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        )}

        {/* Structured Case Study Sections */}
        <div className="mt-16 grid gap-12 border-t border-border pt-12 lg:grid-cols-2">
          {/* Problem Statement */}
          <Reveal className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <SectionHeader icon={ShieldAlert} title="The Problem" />
            <p className="text-base leading-relaxed text-muted-foreground">{project.problem}</p>
          </Reveal>

          {/* Solution */}
          <Reveal delay={0.05} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <SectionHeader icon={CheckCircle2} title="The Solution" />
            <p className="text-base leading-relaxed text-muted-foreground">{project.solution}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Architecture */}
          {project.architecture && project.architecture.length > 0 && (
            <Reveal className="rounded-2xl border border-border bg-surface p-6 md:p-8">
              <SectionHeader icon={Cpu} title="Architecture & System Design" />
              <ul className="space-y-3">
                {project.architecture.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* Key Challenges */}
          {project.challenges && project.challenges.length > 0 && (
            <Reveal delay={0.05} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
              <SectionHeader icon={Code2} title="Engineering Challenges" />
              <ul className="space-y-3">
                {project.challenges.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Technical Trade-offs */}
          {project.tradeoffs && project.tradeoffs.length > 0 && (
            <Reveal className="rounded-2xl border border-border bg-surface p-6 md:p-8">
              <SectionHeader icon={SlidersHorizontal} title="Technical Trade-offs" />
              <ul className="space-y-3">
                {project.tradeoffs.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* Outcome & Impact */}
          <Reveal delay={0.05} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <SectionHeader icon={CheckCircle2} title="Outcome & Measured Impact" />
            <ul className="space-y-3">
              {project.outcome.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground font-medium">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Next Projects Navigation */}
        <div className="mt-20 border-t border-border pt-12">
          <p className="label-mono text-muted-foreground">Explore More Case Studies</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {PROJECTS.filter((p) => p.slug !== project.slug)
              .slice(0, 2)
              .map((p) => (
                <Link
                  key={p.slug}
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-foreground/40"
                >
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-medium">{p.name}</h3>
                    <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <p className="label-mono mt-1 text-muted-foreground">{p.subtitle}</p>
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{p.summary}</p>
                </Link>
              ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
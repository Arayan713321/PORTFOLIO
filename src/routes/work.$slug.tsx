import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { FadeIn, Magnetic, btn } from "@/components/site/motion-bits";
import { PageTitle } from "@/components/site/sections";
import { LetterWall } from "@/components/site/type-fx";
import { projects, site } from "@/data/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = projects.findIndex((p) => p.slug === params.slug);
    const project = projects[index];
    if (!project) throw notFound();
    const next = projects[(index + 1) % projects.length] ?? project;
    return { project, index, next: { slug: next.slug, name: next.name } };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project | Arayan Kumar Shaw" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    const title = `${project.name} | Work | Arayan Kumar Shaw`;
    const description = `${project.name}: ${project.kind}. Built with ${project.stack.join(", ")}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${site.siteUrl}/work/${project.slug}` },
        { property: "og:image", content: site.ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: site.ogImage },
      ],
      links: [{ rel: "canonical", href: `${site.siteUrl}/work/${project.slug}` }],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectError,
});

function ProjectNotFound() {
  const { slug } = Route.useParams();
  return (
    <div className="shell py-44">
      <h1 className="font-display text-7xl">Project not found</h1>
      <p className="mt-4 text-muted-foreground">There is no project called "{slug}".</p>
      <Link to="/work" className={`${btn.primary} mt-8`}>
        Back to work
      </Link>
    </div>
  );
}

function ProjectError({ error }: ErrorComponentProps) {
  return (
    <div className="shell py-44">
      <h1 className="font-display text-7xl">This project didn't load</h1>
      <p className="mt-4 text-muted-foreground">
        {error instanceof Error ? error.message : "Please try again."}
      </p>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <FadeIn className="grid gap-3 border-t border-border py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
      <h2 className="label-mono text-highlight">{label}</h2>
      <div className="min-w-0 text-lg">{children}</div>
    </FadeIn>
  );
}

function Todo({ text }: { text: string }) {
  return (
    <span className="label-mono rounded-md border border-dashed border-gold px-2.5 py-1.5 text-gold">
      {text}
    </span>
  );
}

function ProjectPage() {
  const { project, index, next } = Route.useLoaderData();
  const isTodo = (s: string) => s.startsWith("TODO");

  return (
    <article>
      <header className="relative isolate overflow-hidden">
        <LetterWall
          text={project.name}
          className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
        />
        <div className="shell pb-12 pt-36 sm:pt-44">
          <Link
            to="/work"
            className="label-mono inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> All work
          </Link>
          <div className="label-mono mt-8 flex flex-wrap items-center gap-3 text-highlight">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{project.kind}</span>
            {project.label && (
              <span className="rounded-full border border-current px-3 py-1">{project.label}</span>
            )}
          </div>
          <PageTitle text={project.name} className="break-words" />
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{project.summary}</p>
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l, i) => (
                <Magnetic key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={i === 0 ? btn.primary : btn.outline}
                  >
                    {l.label} <ArrowUpRight className="size-4" />
                  </a>
                </Magnetic>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="shell">
        <Block label="Problem">
          {isTodo(project.problem) ? <Todo text={project.problem} /> : project.problem}
        </Block>
        <Block label="My role">
          {isTodo(project.myRole) ? <Todo text={project.myRole} /> : project.myRole}
        </Block>
        {project.features.length > 0 && (
          <Block label="What it includes">
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 rotate-45 bg-highlight" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>
        )}
        <Block label="Stack">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-border px-4 py-1.5 text-base">
                {s}
              </li>
            ))}
          </ul>
        </Block>
        <Block label="Links">
          {project.links.length > 0 ? (
            <ul className="space-y-2">
              {project.links.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all underline decoration-highlight decoration-2 underline-offset-4"
                  >
                    {l.label}: {l.url}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Todo text="TODO: add links" />
          )}
        </Block>
        <Block label="Screenshots">
          {project.screenshots.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.name} screenshot`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="rounded-2xl border border-border"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1].map((n) => (
                <div
                  key={n}
                  className="label-mono flex aspect-video items-center justify-center rounded-2xl border border-dashed border-gold text-gold"
                >
                  TODO: add screenshot
                </div>
              ))}
            </div>
          )}
        </Block>
      </div>

      <div className="shell mt-16">
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          data-cursor="view"
          className="group flex items-end justify-between gap-6 rounded-3xl bg-lime p-8 text-ink sm:p-12"
        >
          <span className="min-w-0">
            <span className="label-mono">Next project</span>
            <span className="font-display mt-3 block break-words text-6xl sm:text-8xl">
              {next.name}
            </span>
          </span>
          <ArrowRight className="size-10 shrink-0 transition-transform duration-500 group-hover:translate-x-3 sm:size-16" />
        </Link>
      </div>
    </article>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { FadeIn, Reveal } from "@/components/site/motion-bits";
import { PageHeader, ProjectCard } from "@/components/site/sections";
import { ClientGrid } from "@/components/site/work-bits";
import { projects, site } from "@/data/site";

const title = "Work | Arayan Kumar Shaw";
const description =
  "Work by Arayan Kumar Shaw: live Shopify and WordPress client sites, plus Syntrix AI, TARS Chat, PromptLens (prototype) and mobile apps.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${site.siteUrl}/work` },
      { property: "og:image", content: site.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.ogImage },
    ],
    links: [{ rel: "canonical", href: `${site.siteUrl}/work` }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <PageHeader
        label="Work & Client sites"
        title="Work"
        intro="Client websites across Shopify, WordPress, and custom builds alongside my personal and AI projects. Linked sites open in a new tab."
      />
      <div className="shell -mt-4 mb-12 flex flex-wrap gap-3 sm:mb-16">
        <a
          href="#client-sites"
          className="label-mono rounded-full border border-border px-4 py-2 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
        >
          Client sites
        </a>
        <a
          href="#projects"
          className="label-mono rounded-full border border-border px-4 py-2 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
        >
          Personal projects
        </a>
      </div>
      <div id="client-sites" className="scroll-mt-24">
        <ClientGrid />
      </div>
      <section id="projects" className="shell scroll-mt-24 pt-24 sm:pt-32">
        <p className="label-mono text-highlight">Personal projects</p>
        <Reveal as="h2" text="Projects" className="font-display mt-3 text-7xl sm:text-9xl" />
        <div className="mt-10 grid grid-cols-1 gap-6 pb-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <FadeIn key={p.slug} delay={(i % 3) * 0.1}>
              <ProjectCard project={p} index={i} className="h-full" />
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}

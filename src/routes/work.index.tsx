import { createFileRoute } from "@tanstack/react-router";
import { Section, Reveal } from "@/components/site/primitives";
import { WorkCard } from "@/components/site/WorkCard";
import { PROJECTS, type ProjectCategory } from "@/data/site";

const TITLE = "Projects & Case Studies — Arayan Kumar Shaw";
const DESCRIPTION =
  "Production projects across Commerce & Shopify, AI & Full Stack systems, and Mobile & Software engineering. Deep dive into problem statements, architecture, trade-offs, and outcomes.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: WorkIndex,
});

const CATEGORIES: ProjectCategory[] = [
  "Commerce & Shopify",
  "AI & Full Stack",
  "Mobile & Software",
];

function WorkIndex() {
  return (
    <div className="pt-14">
      <Section
        as="h1"
        index="Projects"
        label="Engineering Portfolio"
        title="Production builds, architectures, and case studies."
        intent="Every project represents shipped software with documented architecture decisions, challenges, trade-offs, and measurable outcomes."
      >
        <div className="space-y-16">
          {CATEGORIES.map((cat) => {
            const items = PROJECTS.filter((p) => p.category === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat} id={cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
                <div className="mb-6 flex items-baseline justify-between border-b border-border pb-3">
                  <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">{cat}</h2>
                  <span className="label-mono text-muted-foreground">
                    {String(items.length).padStart(2, "0")} Shipped Projects
                  </span>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((p, i) => (
                    <Reveal key={p.slug} delay={i * 0.04}>
                      <WorkCard project={p} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
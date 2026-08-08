import { createFileRoute } from "@tanstack/react-router";
import { Section, Reveal, Chip } from "@/components/site/primitives";
import { Timeline } from "@/components/site/Timeline";
import { Skills } from "@/components/site/Skills";
import { ExplorationGallery } from "@/components/site/ExplorationGallery";
import {
  PERSONAL,
  PRINCIPLES,
  EDUCATION,
  CERTIFICATIONS,
} from "@/data/site";
import { PRIMARY_PORTRAIT } from "@/data/gallery";

const TITLE = "About Arayan Kumar Shaw — Software Engineer & Product Builder";
const DESCRIPTION =
  "How I work: outcome-first engineering across Shopify commerce, product frontends, mobile apps and applied AI. Experience, principles, capabilities, and background.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-14">
      <Section as="h1" index="About" label="Who I am" title={PERSONAL.headline}>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-6">
            <p className="text-lg leading-relaxed md:text-xl">{PERSONAL.summary}</p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I started with production client storefronts — Shopify Liquid themes where a slow product page directly costs a sale — then expanded into cross-platform mobile apps, full-stack systems, and applied RAG AI models. The core engineering standard remains identical: understand the business objective, architect the smallest robust implementation, and measure the real outcome once deployed.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Completing my B.Tech CS degree at University of Engineering and Management, Jaipur, while actively developing production systems for brands across skincare, cosmeceuticals, fine jewellery, and lifestyle wellness. {PERSONAL.availability}.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              <img
                src={PRIMARY_PORTRAIT}
                alt={`Portrait of ${PERSONAL.name}`}
                className="aspect-4/5 w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        index="Exploration"
        label="Trips & Life"
        title="Visual Expeditions & Mountain Treks"
        tone="surface"
      >
        <ExplorationGallery />
      </Section>

      <Section
        index="Principles"
        label="Engineering Philosophy"
        title="Rules guiding every build."
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05} className="bg-background">
              <div className="h-full p-6 md:p-8">
                <span className="label-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl md:text-2xl font-medium">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="Experience" label="Career History" title="Engineering Roles & Deliverables" tone="surface">
        <Timeline />
      </Section>

      <Section index="Capabilities" label="Technical Capabilities" title="Engineering Toolkit & Specializations">
        <Skills />
      </Section>

      <Section index="Background" label="Education & Credentials" title="Academic Background & Certifications" tone="surface">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <p className="label-mono text-muted-foreground">Education</p>
            <h3 className="mt-3 text-xl font-medium text-foreground">{EDUCATION.degree}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{EDUCATION.institution}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="label-mono text-muted-foreground">{EDUCATION.period}</span>
              <span className="label-mono text-primary font-semibold">CGPA {EDUCATION.cgpa}</span>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <p className="label-mono text-muted-foreground">Professional Certifications</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {CERTIFICATIONS.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
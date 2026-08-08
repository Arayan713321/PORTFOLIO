import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/site/Hero";
import { Section, Reveal, Chip } from "@/components/site/primitives";
import { WorkCard } from "@/components/site/WorkCard";
import { Timeline } from "@/components/site/Timeline";
import { Skills } from "@/components/site/Skills";
import { GithubPanel } from "@/components/site/GithubPanel";
import { WorkLogPanel } from "@/components/site/WorkLogPanel";
import { ContactForm } from "@/components/site/ContactForm";
import { ExplorationGallery } from "@/components/site/ExplorationGallery";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  FEATURED_PROJECTS,
  PRINCIPLES,
  SHOPIFY_CASES,
  CLIENT_BRANDS,
  PERSONAL,
  EDUCATION,
  CERTIFICATIONS,
} from "@/data/site";

const TITLE = "Arayan Kumar Shaw — Software Engineer, Shopify Developer, and Product Builder.";
const DESCRIPTION =
  "Software Engineer, Shopify Developer, and Product Builder shipping storefronts, mobile applications, and applied AI systems for client brands.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Home,
});

function Home() {
  const isMobile = useIsMobile();
  const [expandedProjects, setExpandedProjects] = useState(false);
  const [expandedShopify, setExpandedShopify] = useState(false);

  const visibleProjects = (isMobile && !expandedProjects) ? FEATURED_PROJECTS.slice(0, 2) : FEATURED_PROJECTS;
  const visibleShopify = (isMobile && !expandedShopify) ? SHOPIFY_CASES.slice(0, 3) : SHOPIFY_CASES.slice(0, 5);

  return (
    <>
      <Hero />

      {/* ── Section 01: Selected Clients ── */}
      <div className="border-b border-border/30 bg-[#0b0b0f]">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-12 py-16">
          <Reveal>
            <p className="label-mono text-[0.62rem] text-foreground/30 tracking-[0.22em] mb-10">
              SELECTED CLIENTS
            </p>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-5">
            {[
              "Lab91",
              "Truth & Beauty",
              "Truth & Beauty US",
              "Zyro Life",
              "Nutriwish",
              "Auré Jewellery",
              "HKP Writes",
              "UC Brand Labs",
              "Maxen India",
              "Lyve",
              "Maxen USA",
              "Beyond Drama",
            ].map((name, i) => (
              <Reveal key={name} delay={i * 0.04}>
                <p className="font-display text-base font-medium text-foreground/40 transition-colors duration-300 hover:text-foreground/80 tracking-tight">
                  {name}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── Section 02: Selected Impact ── */}
      <div className="border-b border-border/30 bg-background">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-12 py-20">
          <Reveal>
            <p className="label-mono text-[0.62rem] text-foreground/30 tracking-[0.22em] mb-14">
              SELECTED IMPACT
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-border/40">
            {[
              { value: "12+", label: "Live Commerce Stores" },
              { value: "18+", label: "Products Delivered" },
              { value: "4",   label: "Professional Internships" },
              { value: "3",   label: "Engineering Domains" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="lg:px-10 first:pl-0">
                  <p
                    className="font-display font-bold text-foreground leading-none tracking-[-0.05em]"
                    style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
                  >
                    {s.value}
                  </p>
                  <p className="mt-3 text-sm text-foreground/40 font-medium">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Section
        id="work"
        index="03"
        label="Featured Projects"
        title="Selected products across Commerce, AI, and Mobile."
        intent="Each case study covers the problem, architecture, decisions, challenges, trade-offs, and outcomes."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((p) => (
            <Reveal key={p.slug}>
              <WorkCard project={p} large />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4 items-center">
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-surface"
            >
              Explore All Projects <ArrowUpRight className="size-4" strokeWidth={2} />
            </Link>
          </Reveal>
          {isMobile && FEATURED_PROJECTS.length > 2 && (
            <Reveal>
              <button
                type="button"
                onClick={() => setExpandedProjects((e) => !e)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-surface"
              >
                <span>{expandedProjects ? "Show Fewer Projects" : "Show All Featured Projects"}</span>
              </button>
            </Reveal>
          )}
        </div>
      </Section>

      <Section
        id="commerce"
        index="04"
        label="Commerce & Shopify"
        title="Shopify stores built for revenue and speed."
        intent="Liquid theme development, custom dynamic section schemas, metafield integration, and Core Web Vitals optimization."
        tone="surface"
      >
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
          {visibleShopify.map((c, i) => (
            <li key={c.slug}>
              <Link
                to="/shopify/$slug"
                params={{ slug: c.slug }}
                className="group grid gap-3 p-6 transition-colors hover:bg-surface md:grid-cols-[1fr_1.2fr_auto] md:items-center md:gap-8"
              >
                <div>
                  <span className="label-mono text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-xl md:text-2xl font-medium">{c.brand}</h3>
                  <p className="label-mono mt-1 text-muted-foreground">{c.category}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.overview}</p>
                <span className="label-mono inline-flex items-center gap-1.5 text-foreground md:justify-self-end">
                  Case Study
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4 items-center">
          <Reveal>
            <Link
              to="/shopify"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-surface"
            >
              All Commerce & Shopify Work <ArrowUpRight className="size-4" strokeWidth={2} />
            </Link>
          </Reveal>
          {isMobile && SHOPIFY_CASES.length > 3 && (
            <Reveal>
              <button
                type="button"
                onClick={() => setExpandedShopify((e) => !e)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-surface"
              >
                <span>{expandedShopify ? "Show Fewer Brands" : "Show All Shopify Brands"}</span>
              </button>
            </Reveal>
          )}
        </div>
      </Section>

      {/* Trips & Exploring Media Carousel */}
      <Section
        id="exploring"
        index="05"
        label="Trips & Life"
        title="Expeditions & Creative Exploration"
        intent="Real trip media, mountain treks, and visual exploration outside engineering."
      >
        <ExplorationGallery />
      </Section>

      <Section
        id="experience"
        index="06"
        label="Career History"
        title="Engineering experience & track record."
        intent="On-site and remote engineering roles across commerce teams, mobile development, and client delivery."
        tone="surface"
      >
        <Timeline />
      </Section>

      <Section
        id="thinking"
        index="07"
        label="Engineering Principles"
        title="Four rules I hold every build to."
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05} className="bg-background">
              <div className="h-full p-6 md:p-8">
                <span className="label-mono text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl md:text-2xl font-medium">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="log"
        index="08"
        label="Live Work Log"
        title="What I'm building right now."
        intent="Synced live from my working document — continuous development updates."
        tone="surface"
      >
        <WorkLogPanel limit={4} />
        <Reveal className="mt-10">
          <Link
            to="/log"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-surface"
          >
            Read the Full Work Log <ArrowUpRight className="size-4" strokeWidth={2} />
          </Link>
        </Reveal>
      </Section>

      <Section
        id="skills"
        index="09"
        label="Capabilities"
        title="Core Engineering Capabilities"
      >
        <Skills />
      </Section>

      <Section
        id="github"
        index="10"
        label="Open Source"
        title="Live metrics from GitHub."
        intent="Repository counts, language distribution, and recent commit pushes read directly from the GitHub API."
        tone="surface"
      >
        <GithubPanel />
      </Section>

      <Section
        id="background"
        index="11"
        label="Background"
        title="Computer Science Engineer & Product Specialist"
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed md:text-xl">{PERSONAL.summary}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-primary"
            >
              Learn more about my background <ArrowUpRight className="size-4" strokeWidth={2} />
            </Link>
          </Reveal>
          <Reveal delay={0.05} className="space-y-8">
            <div className="rounded-2xl border border-border bg-background p-6">
              <p className="label-mono text-muted-foreground">Education</p>
              <h3 className="mt-3 text-lg font-medium">{EDUCATION.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{EDUCATION.institution}</p>
              <p className="label-mono mt-3 text-muted-foreground">
                {EDUCATION.period} · CGPA {EDUCATION.cgpa}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <p className="label-mono text-muted-foreground">Certifications</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {CERTIFICATIONS.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        id="contact"
        index="12"
        label="Get In Touch"
        title="Have a project that needs engineering?"
        intent="Freelance engagements, full-time engineering roles, or storefront performance optimizations."
        tone="surface"
      >
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="order-2 lg:order-1">
            <ContactForm />
          </div>
          <Reveal delay={0.05} className="order-1 lg:order-2 space-y-4">
            <a
              href={`mailto:${PERSONAL.email}`}
              className="block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-foreground"
            >
              <p className="label-mono text-muted-foreground">Email</p>
              <p className="mt-2 font-display text-lg tracking-tight font-medium break-all">{PERSONAL.email}</p>
            </a>
            <a
              href={`tel:${PERSONAL.phone.replace(/\s/g, "")}`}
              className="block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-foreground"
            >
              <p className="label-mono text-muted-foreground">Phone</p>
              <p className="mt-2 font-display text-lg tracking-tight font-medium">{PERSONAL.phone}</p>
            </a>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="label-mono text-muted-foreground">Availability</p>
              <p className="mt-2 text-sm text-foreground">{PERSONAL.availability}</p>
              <p className="mt-1 text-sm text-muted-foreground">Based in {PERSONAL.location}</p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
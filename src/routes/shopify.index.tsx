import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Section, Reveal, Chip } from "@/components/site/primitives";
import { SHOPIFY_CASES } from "@/data/site";

const TITLE = "Shopify & Commerce Work — Arayan Kumar Shaw";
const DESCRIPTION =
  "Shopify theme development, custom Liquid sections, metafield-driven templates and Core Web Vitals work on live storefronts for skincare, cosmeceuticals, jewellery and wellness brands.";

export const Route = createFileRoute("/shopify/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: ShopifyIndex,
});

function ShopifyIndex() {
  return (
    <div className="pt-14">
      <Section
        as="h1"
        index="Commerce"
        label="Shopify Engineering"
        title="Storefronts built for performance & conversion."
        intent="Production client stores built and maintained — detailing project requirements, technical implementation, and measured impact."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {SHOPIFY_CASES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.04}>
              <Link
                to="/shopify/$slug"
                params={{ slug: c.slug }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-foreground/40"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-medium text-foreground">{c.brand}</h3>
                    <p className="label-mono mt-1 text-muted-foreground">{c.category}</p>
                  </div>
                  <span className="label-mono text-muted-foreground">{c.period}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.overview}</p>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-6">
                  {c.stack.slice(0, 4).map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                  <span className="label-mono ml-auto inline-flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 font-medium">
                    Read Case Study <ArrowUpRight className="size-3.5" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
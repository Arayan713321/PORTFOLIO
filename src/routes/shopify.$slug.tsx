import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container, Chip, Reveal } from "@/components/site/primitives";
import { SHOPIFY_CASES, type ShopifyCase } from "@/data/site";

export const Route = createFileRoute("/shopify/$slug")({
  loader: ({ params }) => {
    const study = SHOPIFY_CASES.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Case study not found" }, { name: "robots", content: "noindex" }] };
    }
    const { study } = loaderData;
    const title = `${study.brand} — Shopify Case Study | Arayan Kumar Shaw`;
    return {
      meta: [
        { title },
        { name: "description", content: study.overview },
        { property: "og:title", content: title },
        { property: "og:description", content: study.overview },
      ],
    };
  },
  notFoundComponent: () => (
    <Container className="py-40 text-center">
      <h1 className="text-3xl font-display">Case study not found</h1>
      <Link to="/shopify" className="mt-6 inline-block text-sm underline underline-offset-4">
        Back to commerce work
      </Link>
    </Container>
  ),
  component: ShopifyDetail,
});

function ShopifyDetail() {
  const { study } = Route.useLoaderData() as { study: ShopifyCase };

  return (
    <article className="pt-32 pb-24 md:pt-40">
      <Container>
        <Link
          to="/shopify"
          className="label-mono inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-3.5" strokeWidth={1.75} /> Commerce Work
        </Link>

        <p className="label-mono mt-8 text-primary">{study.category}</p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.04em] font-semibold text-foreground">
          {study.brand}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">{study.overview}</p>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {[
            { k: "Role", v: study.role },
            { k: "Platform", v: study.platform },
            { k: "Period", v: study.period },
          ].map((row) => (
            <div key={row.k} className="bg-surface p-6">
              <dt className="label-mono text-muted-foreground">{row.k}</dt>
              <dd className="mt-2 text-sm text-foreground font-medium">{row.v}</dd>
            </div>
          ))}
        </dl>

        {study.live && (
          <a
            href={study.live}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Visit Live Storefront <ArrowUpRight className="size-4" strokeWidth={2} />
          </a>
        )}

        {study.image && (
          <Reveal className="mt-12">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              <img
                src={study.image}
                alt={`${study.brand} storefront preview`}
                className="w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        )}

        <div className="mt-16 grid gap-12 border-t border-border pt-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="label-mono text-primary mb-2">The Challenge</p>
            <p className="text-lg leading-relaxed text-foreground md:text-xl font-medium">{study.challenge}</p>
            <div className="mt-8 flex flex-wrap gap-1.5">
              {study.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.05} className="space-y-12">
            {[
              { title: "Technical Deliverables", items: study.built },
              { title: "Measured Outcome & Impact", items: study.impact },
            ].map((block) => (
              <div key={block.title}>
                <p className="label-mono text-primary mb-4">{block.title}</p>
                <ul className="space-y-3">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
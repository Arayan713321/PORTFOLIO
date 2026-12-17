import { createFileRoute } from "@tanstack/react-router";

import { PortraitPop } from "@/components/site/home-sections";
import { FadeIn, Reveal } from "@/components/site/motion-bits";
import { PageHeader } from "@/components/site/sections";
import { certifications, education, jobSimulations, leadership, site, story } from "@/data/site";

const title = "About | Arayan Kumar Shaw";
const description =
  "About Arayan Kumar Shaw: web developer with a B.Tech in Computer Science and Engineering from UEM Jaipur, certifications and leadership.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${site.siteUrl}/about` },
      { property: "og:image", content: site.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.ogImage },
    ],
    links: [{ rel: "canonical", href: `${site.siteUrl}/about` }],
  }),
  component: AboutPage,
});

function Section({
  label,
  title: heading,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="shell grid gap-6 border-t border-border py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 sm:py-20">
      <div>
        <p className="label-mono text-highlight">{label}</p>
        <Reveal as="h2" text={heading} className="font-display mt-3 text-5xl sm:text-7xl" />
      </div>
      <FadeIn className="min-w-0">{children}</FadeIn>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHeader label="About" title="My story" />
      <section className="shell grid gap-12 overflow-x-clip pb-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-start md:gap-16">
        <PortraitPop priority className="md:sticky md:top-28" />
        <div className="space-y-6 text-xl leading-relaxed md:pt-6 sm:text-2xl">
          {story.map((p) => (
            <FadeIn key={p}>
              <p>{p}</p>
            </FadeIn>
          ))}
          <p className="label-mono text-muted-foreground">{site.roles.join(" · ")}</p>
        </div>
      </section>

      <Section label="Education" title="Studies">
        <h3 className="text-2xl font-semibold">{education.degree}</h3>
        <p className="mt-2 text-lg text-muted-foreground">{education.school}</p>
        <p className="label-mono mt-4">
          {education.period} · {education.grade}
        </p>
      </Section>

      <Section label="Leadership" title="Beyond code">
        <ul className="divide-y divide-border">
          {leadership.map((l) => (
            <li key={l} className="flex gap-4 py-4 text-lg">
              <span aria-hidden className="mt-2.5 size-2 shrink-0 rotate-45 bg-highlight" />
              {l}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Certifications" title="Certified">
        <ul className="divide-y divide-border">
          {certifications.map((c) => (
            <li
              key={c.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-4"
            >
              <span className="text-lg">{c.name}</span>
              <span className="label-mono shrink-0 text-muted-foreground">{c.date}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-2xl border border-dashed border-border p-5">
          <p className="label-mono text-muted-foreground">
            Virtual job simulations (not certifications)
          </p>
          <p className="mt-2 text-lg">{jobSimulations.join(" · ")}</p>
        </div>
      </Section>
    </>
  );
}

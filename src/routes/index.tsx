import { createFileRoute } from "@tanstack/react-router";

import { AboutTeaser, Education, SkillsBento } from "@/components/site/home-sections";
import { Journey } from "@/components/site/journey";
import { Marquee } from "@/components/site/motion-bits";
import { Hero, Showcase } from "@/components/site/sections";
import { SiteWall } from "@/components/site/work-bits";
import { site, skills } from "@/data/site";

const title =
  "Arayan Kumar Shaw | Web Developer | Software Developer | AI Application Developer (in progress)";
const description =
  "Arayan Kumar Shaw — Web Developer | Software Developer | AI Application Developer (in progress). Shopify and web developer building toward AI applications.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${site.siteUrl}/` },
      { property: "og:image", content: site.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.ogImage },
    ],
    links: [{ rel: "canonical", href: `${site.siteUrl}/` }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <div className="overflow-x-clip">
        <Marquee items={skills} className="-rotate-1 scale-105" />
      </div>
      <SiteWall />
      <Journey />
      <Showcase />
      <Education />
      <SkillsBento />
      <AboutTeaser />
    </>
  );
}

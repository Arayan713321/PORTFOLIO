import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/sections";
import { ClientGrid } from "@/components/site/work-bits";
import { site } from "@/data/site";

const title = "Shopify and client sites | Arayan Kumar Shaw";
const description =
  "Client websites Arayan Kumar Shaw has worked on, including Zyro Life, Nutriwish, Maxen, HKP Writes, Auré Jewellery, Lab91, Truth & Beauty and YEBO Group.";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${site.siteUrl}/clients` },
      { property: "og:image", content: site.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.ogImage },
    ],
    links: [{ rel: "canonical", href: `${site.siteUrl}/clients` }],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  return (
    <>
      <PageHeader
        label="Shopify / client sites"
        title="Client sites"
        intro="Development, theme customisation and implementation across client websites through UC Brand Labs, Pure Cosmeceuticals and freelance work. Linked ones open in a new tab."
      />
      <ClientGrid />
    </>
  );
}

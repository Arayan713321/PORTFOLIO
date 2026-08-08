import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/primitives";
import { WorkLogPanel } from "@/components/site/WorkLogPanel";

const TITLE = "Work Log — Arayan Kumar Shaw";
const DESCRIPTION =
  "A live log of what I'm building, synced from the working document I keep updated — active projects, client work, and engineering milestones.";

export const Route = createFileRoute("/log")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: LogPage,
});

function LogPage() {
  return (
    <div className="pt-14">
      <Section
        as="h1"
        index="Log"
        label="Engineering Activity"
        title="Live work log and build ledger."
        intent="Reads live status from active engineering documents to reflect real weekly deliverables."
      >
        <WorkLogPanel />
      </Section>
    </div>
  );
}
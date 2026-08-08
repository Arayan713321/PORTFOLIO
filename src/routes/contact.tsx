import { createFileRoute } from "@tanstack/react-router";
import { Section, Reveal } from "@/components/site/primitives";
import { ContactForm } from "@/components/site/ContactForm";
import { PERSONAL, RESUME_URL } from "@/data/site";

const TITLE = "Contact Arayan Kumar Shaw — Software Engineer & Product Builder";
const DESCRIPTION =
  "Start a Shopify build, full-stack application, mobile project, or AI implementation. Direct email, phone, and project brief form.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pt-14">
      <Section
        as="h1"
        index="Contact"
        label="Direct Communication"
        title="Let's build something extraordinary."
        intent="Provide project scope, target timeline, or technical requirements to begin."
      >
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <ContactForm />
          <Reveal delay={0.05} className="space-y-6">
            <a
              href={`mailto:${PERSONAL.email}`}
              className="block rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-foreground"
            >
              <p className="label-mono text-muted-foreground">Direct Email</p>
              <p className="mt-2 font-display text-xl tracking-tight font-medium">{PERSONAL.email}</p>
            </a>
            <a
              href={`tel:${PERSONAL.phone.replace(/\s/g, "")}`}
              className="block rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-foreground"
            >
              <p className="label-mono text-muted-foreground">Phone Number</p>
              <p className="mt-2 font-display text-xl tracking-tight font-medium">{PERSONAL.phone}</p>
            </a>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="label-mono text-muted-foreground">Profiles & Downloads</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {[
                  { href: PERSONAL.linkedin, label: "LinkedIn" },
                  { href: PERSONAL.github, label: "GitHub" },
                  { href: PERSONAL.twitter, label: "X" },
                  { href: RESUME_URL, label: "Resume (PDF)" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline underline-offset-4 hover:text-primary font-medium"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="label-mono text-muted-foreground">Current Availability</p>
              <p className="mt-2 text-sm text-foreground font-medium">{PERSONAL.availability}</p>
              <p className="mt-1 text-sm text-muted-foreground">Based in {PERSONAL.location}</p>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
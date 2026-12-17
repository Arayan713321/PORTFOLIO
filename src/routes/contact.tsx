import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { SocialIcon } from "@/components/site/icons";
import { FadeIn, Magnetic, btn } from "@/components/site/motion-bits";
import { PageHeader } from "@/components/site/sections";
import { site, socials } from "@/data/site";
import { sendContactMessage } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

const title = "Contact | Arayan Kumar Shaw";
const description =
  "Get in touch with Arayan Kumar Shaw by form, email, WhatsApp, LinkedIn, GitHub, Instagram or Facebook.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${site.siteUrl}/contact` },
      { property: "og:image", content: site.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.ogImage },
    ],
    links: [{ rel: "canonical", href: `${site.siteUrl}/contact` }],
  }),
  component: ContactPage,
});

const empty = { name: "", email: "", message: "", website: "" };
const field =
  "mt-2 w-full border-0 border-b-2 border-input bg-transparent py-3 text-xl outline-hidden transition-colors placeholder:text-muted-foreground/60 focus:border-highlight";

function ContactPage() {
  const send = useServerFn(sendContactMessage);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof empty, string>>>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(empty);
      } else if ("reason" in res && res.reason === "rate_limited") {
        toast.error("Too many messages sent recently. Please wait a minute or email me directly.");
      } else {
        toast.error("Your message could not be sent. Please email me instead.");
      }
    },
    onError: () => toast.error("Your message could not be sent. Please email me instead."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "message") next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  const links = [
    {
      key: "email",
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      props: {},
      icon: <Mail className="size-5" />,
    },
    ...socials.map((x) => ({
      key: x.key,
      label: x.label,
      value: x.handle,
      href: x.url,
      props: ext,
      icon: <SocialIcon name={x.key} className="size-5" />,
    })),
  ];

  return (
    <>
      <PageHeader
        label="Contact"
        title="Say hello"
        intro="Send a message here, or reach me directly by email, WhatsApp or any of my socials."
      />
      <section className="shell grid gap-14 pb-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20">
        <FadeIn>
          {sent ? (
            <div role="status" className="rounded-3xl bg-lime p-8 text-ink sm:p-12">
              <p className="font-display text-6xl sm:text-7xl">Message sent</p>
              <p className="mt-4 text-lg">Thank you. Your message has been saved for Arayan.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="label-mono mt-8 underline underline-offset-4"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-8">
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={set("website")}
                />
              </div>
              <div>
                <label htmlFor="name" className="label-mono text-muted-foreground">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={set("name")}
                  className={field}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-2 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="label-mono text-muted-foreground">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  value={values.email}
                  onChange={set("email")}
                  className={field}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="message" className="label-mono text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  value={values.message}
                  onChange={set("message")}
                  className={`${field} resize-none`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-2 text-sm text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>
              <Magnetic>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className={`${btn.primary} disabled:opacity-60`}
                >
                  {mutation.isPending ? "Sending…" : "Send message"} <Send className="size-4" />
                </button>
              </Magnetic>
            </form>
          )}
        </FadeIn>

        <FadeIn delay={0.1}>
          <ul className="divide-y divide-border border-y border-border">
            {links.map((l) => (
              <li key={l.key}>
                <a
                  href={l.href}
                  {...l.props}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    {l.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="label-mono text-muted-foreground">{l.label}</span>
                    <span className="mt-1 block break-all text-xl font-medium group-hover:text-highlight">
                      {l.value}
                    </span>
                  </span>
                  <ArrowUpRight className="size-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>
      </section>
    </>
  );
}

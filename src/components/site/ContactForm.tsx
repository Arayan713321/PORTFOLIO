import { useState } from "react";
import { Send, Copy, Check, AlertCircle } from "lucide-react";
import { PERSONAL } from "@/data/site";

const PROJECT_TYPES = [
  "Shopify Storefront",
  "Full-Stack Web App",
  "Mobile App (Flutter)",
  "AI / LLM Integration",
  "Performance Pass",
];

export function ContactForm() {
  const [type, setType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!emailInput.trim() || !emailInput.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please enter a project description (at least 10 characters).");
      return;
    }

    const subject = `${type} Project Enquiry — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${emailInput}`,
      company ? `Company: ${company}` : "",
      `Project Category: ${type}`,
      "",
      `Message:`,
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none transition-colors";

  return (
    <div className="space-y-6">
      <form
        className="space-y-5 rounded-2xl border border-border bg-surface p-6 md:p-8 shadow-sm"
        onSubmit={handleFormSubmit}
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h3 className="text-lg font-medium">Send a Message</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Direct mail brief submission</p>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-500" /> Copied Email
              </>
            ) : (
              <>
                <Copy className="size-3.5 text-muted-foreground" /> Copy Email
              </>
            )}
          </button>
        </div>

        {submitted ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-3">
            <div className="inline-flex size-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
              <Check className="size-5" />
            </div>
            <h4 className="text-lg font-medium text-foreground">Brief Prefilled!</h4>
            <p className="text-sm text-muted-foreground">
              Your default email client has been launched with your prefilled message. You can also contact directly at{" "}
              <a href={`mailto:${PERSONAL.email}`} className="text-primary underline">
                {PERSONAL.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 text-xs font-mono text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Reset Form
            </button>
          </div>
        ) : (
          <>
            {errorMsg && (
              <div className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-destructive font-medium">
                <AlertCircle className="size-4 shrink-0" />
                {errorMsg}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="label-mono text-muted-foreground">Your Name *</span>
                <input
                  required
                  className={field}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Arayan Shaw"
                  autoComplete="name"
                />
              </label>
              <label className="block space-y-2">
                <span className="label-mono text-muted-foreground">Your Email *</span>
                <input
                  required
                  type="email"
                  className={field}
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="aryan@example.com"
                  autoComplete="email"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="label-mono text-muted-foreground">Company / Organization (Optional)</span>
              <input
                className={field}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Brands Inc."
                autoComplete="organization"
              />
            </label>

            <fieldset className="space-y-2">
              <legend className="label-mono text-muted-foreground">Project Discipline</legend>
              <div className="flex flex-wrap gap-2 pt-1">
                {PROJECT_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    aria-pressed={type === t}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      type === t
                        ? "border-primary bg-primary/10 text-foreground font-semibold"
                        : "border-border text-muted-foreground hover:border-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="block space-y-2">
              <span className="label-mono text-muted-foreground">Project Scope & Brief *</span>
              <textarea
                required
                className={`${field} min-h-32 resize-y`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe what you are building, key requirements, target timeline, or store URL..."
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Send Project Brief <Send className="size-4" strokeWidth={1.75} />
              </button>
              <p className="text-xs text-muted-foreground">
                Launches your mail client prefilled with {PERSONAL.email}
              </p>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
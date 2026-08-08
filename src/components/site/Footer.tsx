import { Link } from "@tanstack/react-router";
import { PERSONAL } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-16 md:px-10">
        <div className="mt-0 grid grid-cols-2 gap-8 border-t border-border pt-8 md:flex md:flex-row md:items-start md:justify-between">
          <div className="space-y-1 col-span-2 sm:col-span-1">
            <p className="label-mono text-muted-foreground">Availability</p>
            <p className="text-sm max-w-xs">{PERSONAL.availability}</p>
          </div>
          <div className="space-y-1 col-span-2 sm:col-span-1">
            <p className="label-mono text-muted-foreground">Direct Contact</p>
            <a href={`mailto:${PERSONAL.email}`} className="block text-sm hover:text-primary transition-colors truncate">
              {PERSONAL.email}
            </a>
            <a href={`tel:${PERSONAL.phone.replace(/\s/g, "")}`} className="block text-sm hover:text-primary transition-colors">
              Phone: {PERSONAL.phone}
            </a>
            <a href={PERSONAL.whatsapp} target="_blank" rel="noopener noreferrer" className="block text-sm text-emerald-500 hover:underline">
              WhatsApp: {PERSONAL.whatsappNumber}
            </a>
          </div>
          <div className="space-y-1 col-span-1">
            <p className="label-mono text-muted-foreground">Connect</p>
            {[
              { href: PERSONAL.github, label: "GitHub" },
              { href: PERSONAL.linkedin, label: "LinkedIn" },
              { href: PERSONAL.instagram, label: "Instagram" },
              { href: PERSONAL.whatsapp, label: "WhatsApp Chat" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm hover:text-primary transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
          <div className="space-y-1 col-span-1">
            <p className="label-mono text-muted-foreground">Navigation</p>
            {[
              { to: "/work", label: "Work" },
              { to: "/shopify", label: "Commerce" },
              { to: "/log", label: "Work log" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="block text-sm hover:text-primary transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="label-mono mt-12 text-muted-foreground">
          © {year} {PERSONAL.name} · All rights reserved.
        </p>
      </div>
    </footer>
  );
}
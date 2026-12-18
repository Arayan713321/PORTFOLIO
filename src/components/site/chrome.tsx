import { Link, useNavigate, useRouter, useRouterState } from "@tanstack/react-router";
import Lenis from "lenis";
import { ArrowUpRight, Command as CommandIcon, Menu, Moon, Sun, X } from "lucide-react";
import { animate, AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Command,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects, site, socials } from "@/data/site";
import { cn } from "@/lib/utils";
import { SocialIcon } from "./icons";
import { MetricsPill } from "./metrics-pill";
import { Magnetic, Reveal, btn } from "./motion-bits";
import { Monogram } from "./type-fx";

const NAV = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const OPEN_PALETTE = "aks:open-palette";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------- Theme ---------- */
function useTheme() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const read = () => setDark(document.documentElement.classList.contains("dark"));
    read();
    window.addEventListener("aks:theme", read);
    return () => window.removeEventListener("aks:theme", read);
  }, []);
  return dark;
}

function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", next);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event("aks:theme"));
}

/* ---------- Smooth scroll ---------- */
export function SmoothScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lenisRef = useRef<Lenis | null>(null);
  const back = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
    lenisRef.current = lenis;
    const onPop = () => {
      back.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // A new page starts at the top; back/forward keeps the browser's restored position.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const lenis = lenisRef.current;
    if (!lenis) {
      if (!back.current) window.scrollTo(0, 0);
      back.current = false;
      return;
    }
    if (back.current) {
      back.current = false;
      requestAnimationFrame(() => lenis.scrollTo(window.scrollY, { immediate: true, force: true }));
    } else {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
  }, [pathname]);

  return null;
}

/* ---------- Intro (~1.6s, skippable, once per visit) ---------- */
export function Intro() {
  const [show, setShow] = useState(true);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let seen = document.documentElement.dataset["intro"] === "seen";
    try {
      seen = seen || sessionStorage.getItem("intro") === "1";
      sessionStorage.setItem("intro", "1");
    } catch {
      /* storage unavailable */
    }
    if (seen || prefersReducedMotion()) {
      setShow(false);
      return;
    }

    const elapsed = typeof performance !== "undefined" ? performance.now() : 0;
    const remainMs = Math.min(1650, Math.max(1150, Math.round(1650 - elapsed)));
    const startPct = Math.min(35, Math.round((elapsed / 1650) * 100));

    const ctrl = animate(startPct, 100, {
      duration: Math.max(0.9, (remainMs - 80) / 1000),
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (pctRef.current)
          pctRef.current.textContent = `${String(Math.round(v)).padStart(2, "0")}%`;
      },
    });

    const skip = () => setShow(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") skip();
    };
    const t = window.setTimeout(skip, remainMs);
    window.addEventListener("keydown", onKey);
    return () => {
      ctrl.stop();
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro-overlay fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink p-5 text-lime sm:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setShow(false)}
        >
          {/* Ambient radial glow + subtle blueprint dot texture */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,oklch(0.885_0.19_122/16%),transparent_62%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--lime)_1px,transparent_1px)] bg-[size:26px_26px] opacity-[0.07]"
          />

          {/* Top bar */}
          <div className="label-mono relative flex items-center justify-between gap-4 text-lime/80">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="size-2 animate-pulse rounded-full bg-lime" />
              {site.roles[0]}
            </span>
            <span>Portfolio · 2026</span>
          </div>

          {/* Centerpiece: orbital rings + CSS self-drawing monogram + masked kinetic typography */}
          <div className="relative flex flex-1 flex-col items-center justify-center py-6 text-center">
            <div
              aria-hidden
              className="pointer-events-none relative flex size-44 items-center justify-center sm:size-64"
            >
              <span className="intro-ring-cw absolute inset-0 rounded-full border border-dashed border-lime/30" />
              <span className="intro-ring-ccw absolute inset-4 rounded-full border border-peach/20 sm:inset-5" />
              <svg
                viewBox="0 0 100 100"
                fill="none"
                className="size-24 overflow-visible text-lime sm:size-36"
              >
                <path
                  d="M14 98 L50 4 L86 98 L26 58 L106 58"
                  stroke="currentColor"
                  strokeWidth={2.6}
                  strokeLinejoin="miter"
                  className="intro-monogram-path"
                />
              </svg>
            </div>

            <div className="relative -mt-4 flex flex-col items-center sm:-mt-6">
              <div className="overflow-hidden px-2">
                <p className="intro-rise-1 font-display text-[17vw] leading-[0.86] tracking-tight sm:text-[10.5vw]">
                  {site.firstName}
                </p>
              </div>

              <div
                aria-hidden
                className="intro-rule-anim my-2 h-px w-28 origin-center bg-gradient-to-r from-transparent via-lime to-transparent sm:my-3 sm:w-48"
              />

              <div className="overflow-hidden px-2 pb-1">
                <p className="intro-rise-2 font-serif text-[8.5vw] italic leading-none text-peach sm:text-[4.6vw]">
                  {site.restName}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom live counter + progress bar + skip button */}
          <div className="relative space-y-3">
            <div className="label-mono flex items-center justify-between gap-4">
              <span ref={pctRef} className="tabular-nums text-lime">
                00%
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShow(false);
                }}
                className="min-h-11 rounded-full border border-lime/35 bg-ink/70 px-4 text-lime transition-colors hover:bg-lime hover:text-ink"
              >
                Skip intro
              </button>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-lime/15">
              <div className="intro-bar-anim h-full w-full origin-left bg-lime" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Custom cursor (desktop, fine pointers only) ---------- */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "view">("default");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion())
      return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest("[data-cursor='view']")) setMode("view");
      else if (el?.closest("a, button, [role='button'], input, textarea, [cmdk-item]"))
        setMode("link");
      else setMode("default");
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = mode === "view" ? 92 : mode === "link" ? 56 : 30;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]">
      <motion.div
        className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className={cn(
            "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime",
            mode === "view"
              ? "bg-lime text-ink"
              : mode === "link"
                ? "bg-lime/25"
                : "bg-transparent",
          )}
          animate={{ width: size, height: size }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          {mode === "view" && <span className="label-mono font-semibold">View</span>}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------- Command palette (Cmd/Ctrl+K) ---------- */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, onOpen);
    };
  }, []);

  const run = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };
  const external = (url: string) => run(() => window.open(url, "_blank", "noopener,noreferrer"));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent data-lenis-prevent className="overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">Search pages, projects and links</DialogDescription>
        <Command>
          <CommandInput placeholder="Jump to a page, project or link…" />
          <CommandList>
            <CommandEmpty>Nothing found.</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem onSelect={run(() => void navigate({ to: "/" }))}>Home</CommandItem>
              {NAV.map((n) => (
                <CommandItem key={n.to} onSelect={run(() => void navigate({ to: n.to }))}>
                  {n.label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Projects">
              {projects.map((p) => (
                <CommandItem
                  key={p.slug}
                  onSelect={run(
                    () => void navigate({ to: "/work/$slug", params: { slug: p.slug } }),
                  )}
                >
                  {p.name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Links">
              <CommandItem onSelect={external(`mailto:${site.email}`)}>Email Arayan</CommandItem>
              {socials.map((x) => (
                <CommandItem key={x.key} onSelect={external(x.url)}>
                  <SocialIcon name={x.key} className="size-4" /> {x.label}
                </CommandItem>
              ))}
              <CommandItem onSelect={external(site.resumeUrl)}>Download resume</CommandItem>
              <CommandItem onSelect={run(toggleTheme)}>Switch light / dark theme</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/* ---------- Social icon buttons ---------- */
function SocialRow({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {socials.map((x) => (
        <li key={x.key}>
          <a
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${x.label}, opens in a new tab`}
            className={cn(
              "flex size-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink",
              itemClassName,
            )}
          >
            <SocialIcon name={x.key} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Navigation ---------- */
export function Nav() {
  const dark = useTheme();
  const [menu, setMenu] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const router = useRouter();
  useEffect(() => setMenu(false), [pathname]);

  // Preload top-level nav route chunks gently after mount so desktop and mobile clicks are instant.
  useEffect(() => {
    const t = window.setTimeout(() => {
      for (const item of NAV) {
        if (item.to !== pathname) {
          void router.preloadRoute({ to: item.to }).catch(() => {});
        }
      }
    }, 1200);
    return () => window.clearTimeout(t);
  }, [router, pathname]);

  // Prevent background scroll bleed while the mobile menu overlay is open.
  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menu]);

  const closeMenu = () => setMenu(false);

  const iconBtn =
    "flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-md transition-colors hover:bg-foreground hover:text-background touch-manipulation";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="shell grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-4">
          <Link
            to="/"
            onClick={closeMenu}
            aria-label={`${site.name}, home`}
            className="flex min-h-11 items-center gap-2.5 justify-self-start rounded-full border border-border bg-background/70 py-1.5 pl-1.5 pr-4 backdrop-blur-md touch-manipulation"
          >
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-full bg-lime text-ink"
            >
              <Monogram className="size-4" />
            </span>
            <span className="label-mono hidden sm:inline">{site.name}</span>
            <span className="label-mono sm:hidden">Arayan</span>
          </Link>

          <nav
            aria-label="Main"
            className="hidden rounded-full border border-border bg-background/70 p-1 backdrop-blur-md md:flex"
          >
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/10"
                activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="col-start-3 flex items-center gap-2 justify-self-end">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE))}
              className="label-mono hidden h-10 items-center gap-1.5 rounded-full border border-border bg-background/70 px-3.5 backdrop-blur-md transition-colors hover:bg-foreground hover:text-background sm:flex"
              aria-label="Open command palette"
            >
              <CommandIcon className="size-3.5" />K
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className={iconBtn}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              className={cn(iconBtn, "md:hidden")}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
            >
              {menu ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.nav
            aria-label="Mobile"
            className="fixed inset-0 z-40 flex flex-col justify-end overflow-y-auto bg-lime px-6 pb-10 pt-24 text-ink md:hidden"
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {[{ to: "/", label: "Home" } as const, ...NAV].map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={closeMenu}
                className="font-display block border-b border-ink/20 py-3 text-5xl transition-opacity active:opacity-65 touch-manipulation sm:text-6xl"
              >
                {n.label}
              </Link>
            ))}
            <a href={`mailto:${site.email}`} className="label-mono mt-8 break-all">
              {site.email}
            </a>
            <SocialRow
              className="mt-5"
              itemClassName="border-ink/40 hover:bg-ink hover:text-lime"
            />
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Page transition ---------- */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);
  const isFirst = first.current;
  useEffect(() => {
    first.current = false;
  }, []);

  return (
    <>
      <motion.div
        key={`curtain-${pathname}`}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] origin-top bg-lime"
        initial={isFirst ? false : { scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.main
        key={pathname}
        initial={isFirst ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
    </>
  );
}

/* ---------- Footer with contact CTA ---------- */
export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <footer className="mt-24 border-t border-border">
      {pathname !== "/contact" && (
        <section className="shell py-20 sm:py-28">
          <p className="label-mono text-highlight">Contact</p>
          <Reveal
            as="h2"
            text="Let's build something."
            className="font-display mt-4 text-[15vw] lg:text-[9.5rem]"
          />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link to="/contact" className={btn.primary}>
                Get in touch <ArrowUpRight className="size-4" />
              </Link>
            </Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="break-all text-base underline decoration-highlight decoration-2 underline-offset-4 sm:text-lg"
            >
              {site.email}
            </a>
          </div>
          <SocialRow className="mt-10" />
        </section>
      )}
      <div className="shell flex flex-col gap-5 border-t border-border py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <p className="label-mono text-muted-foreground">{site.name}</p>
            <MetricsPill />
          </div>
          <ul className="label-mono flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((x) => (
              <li key={x.key}>
                <a {...ext} href={x.url} className="hover:text-highlight">
                  {x.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.resumeUrl}
                download={site.resumeFilename}
                className="hover:text-highlight"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
        <p className="text-xs text-muted-foreground">
          Anonymous view and like counts. No personal data stored.
        </p>
      </div>
    </footer>
  );
}

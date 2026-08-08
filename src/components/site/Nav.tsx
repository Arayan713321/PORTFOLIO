import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";
import { PERSONAL, RESUME_URL } from "@/data/site";

const LINKS = [
  { to: "/work", label: "Work" },
  { to: "/shopify", label: "Commerce" },
  { to: "/log", label: "Work log" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress — pinned to very top of viewport */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-px origin-left bg-primary transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />

      {/* Floating pill header */}
      <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
        <div
          className={`mx-auto flex h-14 w-full max-w-[1000px] items-center justify-between rounded-full border px-5 transition-all duration-500 ${
            scrolled
              ? "border-border bg-background/88 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              : "border-border/50 bg-background/60 backdrop-blur-xl"
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            aria-label={PERSONAL.name}
          >
            <span className="font-mono text-sm font-bold tracking-widest text-foreground">AKS</span>
            <span className="hidden text-foreground/20 font-mono sm:block">/</span>
            <span className="hidden text-[0.72rem] font-medium text-foreground/40 sm:block tracking-tight">
              {PERSONAL.name}
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="relative py-1 text-[0.78rem] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute -bottom-0.5 inset-x-0 h-px bg-foreground rounded-full"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-border/70 bg-white/5 px-4 py-2 text-[0.72rem] font-medium text-foreground/80 transition-all duration-200 hover:border-foreground/40 hover:bg-white/10 hover:text-foreground sm:inline-flex"
            >
              Resume <ArrowUpRight className="size-3" strokeWidth={2.5} />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="flex size-8 items-center justify-center rounded-full border border-border/60 text-foreground/60 transition-colors hover:text-foreground md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? <X className="size-3.5" strokeWidth={2} /> : <Menu className="size-3.5" strokeWidth={2} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 w-full max-w-[1000px] overflow-hidden rounded-2xl border border-border bg-background/95 backdrop-blur-2xl shadow-2xl shadow-black/50"
            >
              <nav className="flex flex-col p-4" aria-label="Mobile navigation">
                {LINKS.map((l, idx) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.22 }}
                  >
                    <Link
                      to={l.to}
                      className="flex items-center justify-between border-b border-border/40 py-3.5 text-[0.95rem] font-medium text-foreground/60 transition-colors hover:text-foreground"
                      activeProps={{ className: "text-foreground" }}
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight className="size-4 text-foreground/30" strokeWidth={1.5} />
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: LINKS.length * 0.04, duration: 0.22 }}
                >
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-between rounded-xl border border-border/60 bg-white/5 px-4 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
                  >
                    <span>Download Resume</span>
                    <ArrowUpRight className="size-4 text-foreground/50" strokeWidth={2} />
                  </a>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, Instagram } from "lucide-react";
import { PERSONAL, CLIENT_BRANDS, RESUME_URL } from "@/data/site";
import { PORTRAIT_PHOTOS } from "@/data/gallery";
import { useIsMobile } from "@/hooks/use-mobile";

const EASE = [0.22, 1, 0.36, 1] as const;
const ROLES = ["Software Engineer", "Shopify Developer", "Product Builder", "Web Developer"];

export function Hero() {
  const reduced = useReducedMotion();
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeRole, setActiveRole] = useState(0);
  const isMobile = useIsMobile();
  const [expandedBrands, setExpandedBrands] = useState(false);

  const visibleBrands = isMobile && !expandedBrands
    ? CLIENT_BRANDS.slice(0, 8)
    : CLIENT_BRANDS;

  // Role ticker
  useEffect(() => {
    const t = setInterval(() => setActiveRole((r) => (r + 1) % ROLES.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col bg-background overflow-hidden">
      {/* Subtle dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      {/* Grain overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Nav clearance */}
      <div className="h-24 shrink-0" />

      {/* Main content */}
      <div className="relative flex-1 flex flex-col justify-center">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-12">
          <div className="grid gap-12 lg:grid-cols-[56fr_44fr] lg:items-center">

            {/* ── LEFT: Text Content ── */}
            <div className="space-y-8 lg:pr-10">

              {/* Meta row: availability + name */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex items-center gap-4 flex-wrap"
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="label-mono text-[0.62rem] text-foreground/40 tracking-[0.22em]">
                    AVAILABLE FOR HIRE
                  </span>
                </div>
                <span className="h-px w-10 bg-foreground/10 shrink-0" />
                <span className="label-mono text-[0.6rem] text-foreground/25 tracking-[0.18em]">
                  ARYAN KUMAR SHAW · 2026
                </span>
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE, delay: 0.08 }}
              >
                <h1
                  className="font-display font-bold text-foreground leading-[0.92] tracking-[-0.055em]"
                  style={{ fontSize: "clamp(3.6rem, 7.5vw, 7.5rem)" }}
                >
                  Engineering
                  <br />
                  <span className="gradient-text">experiences</span>
                  <br />
                  for modern
                  <br />
                  brands &amp;
                  <br />
                  <span className="gradient-text">ambitious</span>{" "}ideas.
                </h1>
              </motion.div>

              {/* Animated role ticker */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.4 }}
                className="flex items-center gap-3 h-5 overflow-hidden"
              >
                <span className="w-px h-4 bg-foreground/15 shrink-0" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRole}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="label-mono text-[0.66rem] text-foreground/40 tracking-[0.18em]"
                  >
                    {ROLES[activeRole]}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              {/* Subheading */}
              <motion.p
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
                className="max-w-[380px] text-[0.9rem] leading-[1.7] text-foreground/45"
              >
                Building scalable commerce platforms, AI tools, and digital
                experiences for ambitious brands and startups.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.38, ease: EASE }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Link
                  to="/work"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-[0.82rem] font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:opacity-88 active:scale-[0.98]"
                >
                  Explore Work
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.5}
                  />
                </Link>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-white/5 px-7 py-3.5 text-[0.82rem] font-medium text-foreground/80 transition-all duration-300 hover:border-foreground/35 hover:bg-white/10 hover:text-foreground hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Download className="size-4" strokeWidth={2} /> Resume
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-white/5 px-7 py-3.5 text-[0.82rem] font-medium text-foreground/80 transition-all duration-300 hover:border-foreground/35 hover:bg-white/10 hover:text-foreground hover:scale-[1.02] active:scale-[0.98]"
                >
                  Contact
                </Link>
              </motion.div>

              {/* Social row + micro stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  {[
                    {
                      href: PERSONAL.github,
                      label: "GitHub",
                      icon: <Github className="size-3.5" />,
                    },
                    {
                      href: PERSONAL.linkedin,
                      label: "LinkedIn",
                      icon: <Linkedin className="size-3.5" />,
                    },
                    {
                      href: PERSONAL.instagram,
                      label: "Instagram",
                      icon: <Instagram className="size-3.5" />,
                    },
                    {
                      href: PERSONAL.whatsapp,
                      label: "WhatsApp",
                      icon: (
                        <svg className="size-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.37 5.378 0 12.037 0c3.224.001 6.255 1.258 8.537 3.541 2.282 2.283 3.537 5.315 3.537 8.54 0 6.661-5.374 12.03-12.033 12.03-1.996-.001-3.957-.497-5.69-1.44L0 24zm6.59-4.846c1.62.962 3.208 1.47 4.836 1.47 5.25 0 9.521-4.267 9.524-9.524 0-2.546-.991-4.941-2.793-6.743-1.802-1.802-4.196-2.792-6.735-2.792-5.253 0-9.525 4.268-9.528 9.526-.002 1.734.462 3.426 1.343 4.927l-.988 3.606 3.69-.968z" />
                        </svg>
                      ),
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex size-8 items-center justify-center rounded-full border border-border/50 text-foreground/35 transition-all duration-200 hover:border-foreground/40 hover:text-foreground/80"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>

                {/* Inline stats strip */}
                <div className="flex items-center gap-5 flex-wrap">
                  {["12+ Stores", "18+ Products", "4 Internships"].map((s, i) => (
                    <span key={i} className="label-mono text-[0.58rem] text-foreground/25 tracking-widest">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* ── RIGHT: Dominant Portrait + Floating Badges ── */}
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="relative hidden lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[420px]">
                {/* Portrait image — no border frame, image dominates */}
                <div
                  className="relative w-full overflow-hidden rounded-2xl"
                  style={{ height: "78vh", minHeight: "520px", maxHeight: "700px" }}
                >
                  <img
                    src={PORTRAIT_PHOTOS[activePhotoIndex]}
                    alt={`Portrait of ${PERSONAL.name}`}
                    className="size-full object-cover object-center"
                    style={{ filter: "grayscale(15%) contrast(1.05) brightness(0.95)" }}
                    width={720}
                    height={900}
                  />
                  {/* Bottom fade into page background */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
                    style={{
                      background: "linear-gradient(to top, var(--color-background) 0%, transparent 100%)",
                    }}
                  />
                  {/* Right edge fade */}
                  <div
                    className="absolute inset-y-0 right-0 w-16 pointer-events-none"
                    style={{
                      background: "linear-gradient(to left, var(--color-background) 0%, transparent 100%)",
                    }}
                  />
                </div>

                {/* Photo switcher dots */}
                {PORTRAIT_PHOTOS.length > 1 && (
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
                    {PORTRAIT_PHOTOS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={`Photo ${idx + 1}`}
                        className={`transition-all duration-200 rounded-full ${
                          activePhotoIndex === idx
                            ? "size-1.5 bg-white"
                            : "size-1 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* ── Floating achievement badge 1: Top-left ── */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5, ease: EASE }}
                  className="animate-float-a absolute -left-12 top-8 z-20"
                >
                  <div className="glass-panel rounded-xl px-4 py-3.5 min-w-[138px] shadow-xl shadow-black/30">
                    <p
                      className="font-display font-bold text-foreground leading-none"
                      style={{ fontSize: "1.75rem" }}
                    >
                      12+
                    </p>
                    <p className="label-mono text-[0.55rem] text-foreground/45 mt-1.5 tracking-widest">
                      COMMERCE PROJECTS
                    </p>
                  </div>
                </motion.div>

                {/* ── Floating achievement badge 2: Right-center ── */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5, ease: EASE }}
                  className="animate-float-b absolute -right-10 top-1/3 z-20"
                >
                  <div className="glass-panel rounded-xl px-4 py-3.5 min-w-[142px] shadow-xl shadow-black/30">
                    <p
                      className="font-display font-bold text-foreground leading-none"
                      style={{ fontSize: "1.75rem" }}
                    >
                      18+
                    </p>
                    <p className="label-mono text-[0.55rem] text-foreground/45 mt-1.5 tracking-widest">
                      PRODUCTS SHIPPED
                    </p>
                  </div>
                </motion.div>

                {/* ── Floating achievement badge 3: Bottom-left stack ── */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0, duration: 0.5, ease: EASE }}
                  className="animate-float-c absolute -left-10 bottom-28 z-20"
                >
                  <div className="glass-panel rounded-xl px-4 py-3.5 shadow-xl shadow-black/30">
                    <p className="label-mono text-[0.52rem] text-foreground/35 tracking-widest mb-2">
                      DOMAINS
                    </p>
                    <p className="text-[0.78rem] font-semibold text-foreground/75 font-display tracking-tight">
                      Shopify · AI · Full Stack
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Brand strip ── */}
      <div className="mt-8 border-t border-border/30">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-12 py-3.5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="label-mono text-[0.58rem] text-foreground/20 tracking-[0.22em] shrink-0">SHIPPED FOR</span>
            <span className="h-px w-6 bg-foreground/10 shrink-0 hidden sm:block" />
            {visibleBrands.map((b) => (
              <span
                key={b}
                className="label-mono text-[0.62rem] text-foreground/30 transition-colors duration-200 hover:text-foreground/55"
              >
                {b}
              </span>
            ))}
            {isMobile && CLIENT_BRANDS.length > 8 && (
              <button
                type="button"
                onClick={() => setExpandedBrands((e) => !e)}
                className="label-mono text-[0.62rem] text-primary/50 hover:text-primary transition-colors"
              >
                {expandedBrands ? "less" : `+${CLIENT_BRANDS.length - 8} more`}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Cpu,
  Layers,
  Smartphone,
  Zap,
  Gauge,
  Terminal,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  RotateCw,
} from "lucide-react";
import { CAPABILITIES } from "@/data/site";
import { Reveal } from "./primitives";
import { useIsMobile } from "@/hooks/use-mobile";

const ICONS = [
  ShoppingBag,
  Cpu,
  Layers,
  Smartphone,
  Zap,
  Gauge,
  Terminal,
];

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const isMobile = useIsMobile();
  const [expandedSkills, setExpandedSkills] = useState(false);

  useEffect(() => {
    if (!autoRotate) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CAPABILITIES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [autoRotate]);

  const activeCap = (CAPABILITIES[activeIndex] || CAPABILITIES[0])!;
  const IconComponent = (ICONS[activeIndex % ICONS.length] || ICONS[0]) as any;

  return (
    <div className="space-y-8">
      {/* Capability Deck Selector & Controls */}
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/80 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary animate-pulse" />
            <span className="label-mono text-primary font-semibold">
              Interactive Skill Deck ({activeIndex + 1} / {CAPABILITIES.length})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono transition-colors ${
                autoRotate
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <RotateCw className={`size-3 ${autoRotate ? "animate-spin" : ""}`} />
              <span>{autoRotate ? "Auto-Rotating" : "Paused"}</span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setAutoRotate(false);
                  setActiveIndex((prev) => (prev - 1 + CAPABILITIES.length) % CAPABILITIES.length);
                }}
                aria-label="Previous capability"
                className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface hover:border-foreground transition-all active:scale-95"
              >
                <ChevronLeft className="size-4 text-foreground" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoRotate(false);
                  setActiveIndex((prev) => (prev + 1) % CAPABILITIES.length);
                }}
                aria-label="Next capability"
                className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface hover:border-foreground transition-all active:scale-95"
              >
                <ChevronRight className="size-4 text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Featured Active 3D Rotating Card Spotlight */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15, rotateX: -5 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -15, rotateX: 5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-primary/40 bg-surface/90 p-6 md:p-10 shadow-2xl backdrop-blur-2xl"
          >
            {/* Background Ambient Glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-md">
                  <IconComponent className="size-7" />
                </div>
                <div>
                  <span className="label-mono text-primary font-medium">
                    Capability 0{activeIndex + 1}
                  </span>
                  <h3 className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                    {activeCap.title}
                  </h3>
                </div>
              </div>

              <span className="label-mono rounded-full border border-border/80 bg-background px-3.5 py-1.5 text-xs text-muted-foreground">
                Specialized Expertise
              </span>
            </div>

            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {activeCap.description}
            </p>

            <div className="mt-8 pt-6 border-t border-border/60">
              <p className="label-mono text-[0.65rem] text-muted-foreground mb-3">Core Stack & Engineering Deliverables</p>
              <div className="flex flex-wrap gap-2">
                {activeCap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-primary/25 bg-background px-3.5 py-1.5 text-xs font-mono text-foreground shadow-sm transition-all hover:border-primary hover:text-primary"
                  >
                    <span className="size-1.5 rounded-full bg-primary" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grid Quick Navigation Deck */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-2">
        {(isMobile && !expandedSkills ? CAPABILITIES.slice(0, 4) : CAPABILITIES).map((cap, idx) => {
          const Icon = (ICONS[idx % ICONS.length] || ICONS[0]) as any;
          const isActive = idx === activeIndex;
          return (
            <button
              key={cap.title}
              type="button"
              onClick={() => {
                setAutoRotate(false);
                setActiveIndex(idx);
              }}
              className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                isActive
                  ? "border-primary bg-surface shadow-md ring-2 ring-primary/20 scale-[1.02]"
                  : "border-border/80 bg-surface/50 hover:border-foreground/50 hover:bg-surface"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`label-mono text-[0.65rem] ${isActive ? "text-primary font-bold" : "text-muted-foreground"}`}>
                  0{idx + 1}
                </span>
                <Icon className={`size-4 transition-transform group-hover:scale-110 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              </div>

              <div className="mt-4">
                <p className={`font-display text-sm font-semibold tracking-tight transition-colors ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                  {cap.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {isMobile && CAPABILITIES.length > 4 && (
        <div className="mt-2 text-center">
          <button
            type="button"
            onClick={() => setExpandedSkills((e) => !e)}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary hover:text-primary/80 transition-colors"
          >
            <span>{expandedSkills ? "Show Fewer Skills" : `See All ${CAPABILITIES.length} Skills`}</span>
          </button>
        </div>
      )}
    </div>
  );
}
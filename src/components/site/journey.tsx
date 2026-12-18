import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { TODO, journey } from "@/data/site";
import { cn } from "@/lib/utils";
import { SiteIcon, journeyIcons } from "./icons";
import { FadeIn, Reveal } from "./motion-bits";

/**
 * The scroll story: a line that draws itself from dot to dot as the visitor scrolls,
 * lighting each chapter when the line reaches it.
 */
export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const [shape, setShape] = useState<{ d: string; ys: number[] }>({ d: "", ys: [] });
  const [active, setActive] = useState(0);

  // Site preview that follows the mouse while a site pill is hovered.
  const [preview, setPreview] = useState<{ name: string; src: string } | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 260, damping: 26 });
  const sy = useSpring(py, { stiffness: 260, damping: 26 });

  // Measure the dots and thread one smooth curve through their centres.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      // Offsets ignore transforms, so animations never shift the measured centres.
      const pts = dots.current.flatMap((el) => {
        const li = el?.closest("li");
        if (!el || !li) return [];
        return [
          {
            x: Math.round(li.offsetLeft + el.offsetLeft + el.offsetWidth / 2),
            y: Math.round(li.offsetTop + el.offsetTop + el.offsetHeight / 2),
          },
        ];
      });
      const first = pts[0];
      if (!first) return;
      let d = `M ${first.x} ${first.y}`;
      let prev = first;
      for (const p of pts.slice(1)) {
        const mid = (prev.y + p.y) / 2;
        d += ` C ${prev.x} ${mid}, ${p.x} ${mid}, ${p.x} ${p.y}`;
        prev = p;
      }
      setShape((s) => (s.d === d ? s : { d, ys: pts.map((p) => p.y) }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  const sync = (v: number) => {
    const path = pathRef.current;
    if (!path) return;
    const pt = path.getPointAtLength(path.getTotalLength() * Math.min(1, Math.max(0, v)));
    headRef.current?.setAttribute("cx", String(pt.x));
    headRef.current?.setAttribute("cy", String(pt.y));
    const next = shape.ys.filter((y) => y <= pt.y + 2).length;
    setActive((n) => (n === next ? n : next));
  };
  const syncRef = useRef(sync);
  syncRef.current = sync;
  useMotionValueEvent(progress, "change", (v) => syncRef.current(v));
  // Place the line's head as soon as the curve has been measured.
  const progressRef = useRef(progress);
  progressRef.current = progress;
  useEffect(() => {
    if (shape.d) syncRef.current(progressRef.current.get());
  }, [shape.d]);

  return (
    <section className="shell py-20 sm:py-28">
      <p className="label-mono text-highlight">Professional work</p>
      <Reveal
        as="h2"
        text="Connecting the dots"
        className="font-display mt-3 text-6xl sm:text-8xl"
      />
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        Scroll to follow the line through every place I have worked, oldest first. Hover a site to
        preview it.
      </p>

      <ol ref={listRef} className="relative mt-14 sm:mt-20">
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          fill="none"
        >
          {shape.d && (
            <>
              <path
                d={shape.d}
                className="stroke-foreground/25"
                strokeWidth={2}
                strokeDasharray="2 9"
                strokeLinecap="round"
              />
              <motion.path
                ref={pathRef}
                d={shape.d}
                className="stroke-highlight"
                strokeWidth={3}
                strokeLinecap="round"
                style={{ pathLength: progress }}
              />
              <circle
                ref={headRef}
                r={7}
                className="fill-lime drop-shadow-[0_0_10px_var(--lime)]"
              />
            </>
          )}
        </svg>

        {journey.map((step, i) => {
          const Icon = journeyIcons[step.icon];
          const lit = i < active;
          const left = i % 2 === 0;
          return (
            <li
              key={`${step.title}-${step.period}`}
              className="relative grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-4 pb-14 last:pb-0 md:grid-cols-[minmax(0,1fr)_12rem_minmax(0,1fr)] md:gap-x-10 md:pb-20"
            >
              <div
                className={cn(
                  "flex md:col-start-2 md:row-start-1",
                  left ? "justify-start" : "justify-end",
                )}
              >
                <span
                  ref={(el) => {
                    dots.current[i] = el;
                  }}
                  aria-hidden
                  className={cn(
                    "relative z-10 flex size-12 items-center justify-center rounded-full border-2 transition-all duration-500",
                    lit
                      ? "scale-110 border-lime bg-lime text-ink shadow-[0_0_28px_var(--glow)]"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  <Icon className="size-5" />
                </span>
              </div>

              <FadeIn
                className={cn(
                  "min-w-0 md:row-start-1",
                  left ? "md:col-start-1 md:text-right" : "md:col-start-3",
                )}
              >
                <p className="label-mono text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                  {step.period !== TODO && ` · ${step.period}`}
                </p>
                <h3 className="font-display mt-2 break-words text-4xl sm:text-5xl">{step.title}</h3>
                <p className="mt-2 font-semibold text-highlight">
                  {step.subtitle}
                  {step.companyUrl && (
                    <>
                      {" · "}
                      <a
                        href={step.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-highlight/60 underline-offset-4 hover:decoration-highlight"
                      >
                        Employer website
                      </a>
                    </>
                  )}
                </p>
                <p className={cn("mt-3 max-w-xl text-muted-foreground", left && "md:ml-auto")}>
                  {step.text}
                </p>
                {step.sites.length > 0 && (
                  <ul className={cn("mt-4 flex flex-wrap gap-2", left && "md:justify-end")}>
                    {step.sites.map((s) => {
                      const pill =
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm";
                      return (
                        <li key={s.name}>
                          {s.url ? (
                            <a
                              onPointerEnter={(e) => {
                                // Start the preview at the pointer instead of flying in from the corner.
                                px.jump(e.clientX);
                                py.jump(e.clientY);
                                sx.jump(e.clientX);
                                sy.jump(e.clientY);
                              }}
                              onPointerMove={(e) => {
                                if (e.pointerType !== "mouse" || !s.thumb) return;
                                px.set(e.clientX);
                                py.set(e.clientY);
                                setPreview((p) =>
                                  p?.name === s.name ? p : { name: s.name, src: s.thumb ?? "" },
                                );
                              }}
                              onPointerLeave={() => setPreview(null)}
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(
                                pill,
                                "border-border transition-colors hover:border-lime hover:bg-lime hover:text-ink",
                              )}
                            >
                              <SiteIcon category={s.category} className="size-3.5" />
                              {s.name}
                              <ArrowUpRight className="size-3.5" />
                            </a>
                          ) : (
                            <span
                              className={cn(
                                pill,
                                "border-dashed border-border text-muted-foreground",
                              )}
                            >
                              <SiteIcon category={s.category} className="size-3.5" />
                              {s.name}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </FadeIn>
            </li>
          );
        })}
      </ol>

      <AnimatePresence>
        {preview && (
          <motion.div
            key="preview"
            aria-hidden
            style={{ x: sx, y: sy }}
            className="pointer-events-none fixed left-0 top-0 z-50 w-72"
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25 }}
          >
            <div className="-translate-x-1/2 -translate-y-[115%] overflow-hidden rounded-xl border-2 border-lime bg-ink shadow-2xl">
              <img
                src={preview.src}
                alt=""
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

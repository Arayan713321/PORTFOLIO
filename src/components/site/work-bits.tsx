import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { clientSites, experience, type ClientSite } from "@/data/site";
import { cn } from "@/lib/utils";
import { SiteIcon } from "./icons";
import { FadeIn, Reveal, Tilt } from "./motion-bits";

/** A small browser window around a site picture, or around `children` when there is none. */
export function BrowserFrame({
  src,
  alt,
  domain,
  priority = false,
  className,
  children,
}: {
  src?: string | null;
  alt?: string;
  domain: string;
  priority?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-foreground/15 bg-ink shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-3 py-2">
        <span aria-hidden className="flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-peach/40" />
          <span className="size-2 rounded-full bg-gold" />
          <span className="size-2 rounded-full bg-lime" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-peach/10 px-3 py-1 font-mono text-[0.65rem] text-peach/75">
          {domain}
        </span>
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        {src ? (
          <img
            src={src}
            alt={alt ?? ""}
            width={900}
            height={563}
            loading={priority ? "eager" : "lazy"}
            {...(priority ? { fetchPriority: "high" as const } : {})}
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}

/** Stands in for a picture that does not exist: the name sliding past in three rows of type. */
export function Poster({
  name,
  label,
  icon,
}: {
  name: string;
  label?: string | null;
  icon: ReactNode;
}) {
  const row = (face: string, reverse: boolean) => (
    <div
      aria-hidden
      className={cn(
        "marquee-track flex w-max animate-marquee",
        reverse && "[animation-direction:reverse]",
      )}
    >
      {[0, 1].map((copy) => (
        <span key={copy} className={cn("flex shrink-0", copy === 1 && "marquee-dupe")}>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className={cn("whitespace-nowrap px-[0.2em]", face)}>
              {name}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className="relative size-full overflow-hidden bg-ink text-peach">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(var(--peach)_1px,transparent_1px)] bg-[size:16px_16px] opacity-10"
      />
      <div className="absolute inset-0 flex -rotate-6 scale-125 flex-col justify-center gap-[0.12em] text-[clamp(2.4rem,5.2vw,3.8rem)] leading-none">
        {row("font-display text-outline text-peach/45", false)}
        {row("font-serif italic text-lime", true)}
        {row("font-display text-outline text-peach/45", false)}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--ink)_100%)]"
      />
      <span className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
        {icon}
      </span>
      {label && (
        <span className="label-mono absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-peach/20 bg-ink/85 px-3 py-1.5">
          <span aria-hidden className="size-1.5 rounded-full bg-gold" />
          {label}
        </span>
      )}
    </div>
  );
}

/** One client site: thumbnail in a browser window, name, category and link. */
export function SiteCard({ site, priority = false }: { site: ClientSite; priority?: boolean }) {
  const body = (
    <>
      <Tilt>
        <BrowserFrame
          src={site.thumb}
          alt={`${site.name} home page`}
          domain={site.url ? site.domain : site.name}
          priority={priority}
        >
          <Poster
            name={site.name}
            label={site.status}
            icon={<SiteIcon category={site.category} className="size-5" />}
          />
        </BrowserFrame>
      </Tilt>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h3 className="font-display break-words text-4xl">{site.name}</h3>
          <p className="label-mono mt-2 flex items-center gap-2 text-muted-foreground">
            <SiteIcon category={site.category} className="size-3.5 shrink-0" />
            <span className="min-w-0">{site.category}</span>
          </p>
        </div>
        {site.url && (
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        )}
      </div>
    </>
  );
  return site.url ? (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="view"
      className="group block"
      aria-label={`${site.name}, opens ${site.domain} in a new tab`}
    >
      {body}
    </a>
  ) : (
    <div className="group">{body}</div>
  );
}

/** Every client site, grouped under the company the work was done for. */
export function ClientGrid() {
  // Employers first, freelance builds last.
  const freelance = (company: string) => company.startsWith("Freelance");
  const groups = experience
    .filter((job) => job.sites.length > 0)
    .sort((a, b) => Number(freelance(a.company)) - Number(freelance(b.company)));
  return (
    <div className="space-y-16 sm:space-y-24">
      {groups.map((job, groupIdx) => (
        <section key={job.company} className="shell">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-border pb-5">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <Reveal as="h2" text={job.company} className="font-display text-5xl sm:text-7xl" />
              {job.companyUrl && (
                <a
                  href={job.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono inline-flex items-center gap-1 text-highlight underline decoration-highlight/60 underline-offset-4 hover:decoration-highlight"
                >
                  Employer website <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>
            <p className="label-mono text-muted-foreground">
              {job.role}
              {job.period !== "TODO" && ` · ${job.period}`}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {clientSites
              .filter((s) => s.via === job.company)
              .map((s, i) => (
                <FadeIn key={s.name} delay={(i % 3) * 0.08}>
                  <SiteCard site={s} priority={groupIdx === 0 && i === 0} />
                </FadeIn>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (v: number) => 1 - (1 - v) ** 3;

/** One card of the deck: flies in from the right, then sinks into the pile as the next one lands. */
function DeckCard({
  site,
  index,
  total,
  progress,
  active,
  visible,
  eager,
}: {
  site: ClientSite;
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  visible: boolean;
  eager: boolean;
}) {
  // t < 0: still on its way in. t = 0: on top. t > 0: buried under t newer cards.
  const t = useTransform(progress, (v) => v * (total - 1) - index);
  const lean = index % 2 ? 1 : -1;
  const x = useTransform(t, (v) => `${(1 - easeOut(clamp01(v + 1))) * 105}vw`);
  const y = useTransform(t, (v) => -Math.min(Math.max(v, 0), 3) * 16);
  const scale = useTransform(t, (v) => 1 - Math.min(Math.max(v, 0), 3) * 0.05);
  const rotate = useTransform(t, (v) =>
    v < 0 ? (1 - easeOut(clamp01(v + 1))) * 12 : Math.min(v, 3) * 1.4 * lean,
  );
  const opacity = useTransform(t, (v) => 1 - clamp01(v - 2.4));
  const shade = useTransform(t, (v) => clamp01(v) * 0.55);

  return (
    <motion.li
      style={{
        x,
        y,
        scale,
        rotate,
        opacity,
        zIndex: index,
        visibility: visible ? "visible" : "hidden",
      }}
      className={cn(
        "origin-top [grid-area:1/1]",
        visible && "will-change-transform",
        !active && "pointer-events-none",
      )}
    >
      <a
        href={site.url ?? undefined}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="view"
        tabIndex={active ? 0 : -1}
        className="group relative block"
        aria-label={`${site.name}, opens ${site.domain} in a new tab`}
      >
        <Tilt>
          <BrowserFrame
            src={site.thumb}
            alt={`${site.name} home page`}
            domain={site.domain}
            priority={eager}
          />
        </Tilt>
        <motion.span
          aria-hidden
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 rounded-2xl bg-ink"
        />
      </a>
    </motion.li>
  );
}

/** Round sticker whose ring of text turns as the page scrolls. */
function SpinBadge({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  const id = `ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const rotate = useTransform(progress, [0, 1], [0, 540]);
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none flex items-center justify-center rounded-full bg-lime text-ink shadow-xl",
        className,
      )}
    >
      <motion.svg viewBox="0 0 100 100" style={{ rotate }} className="absolute inset-0 size-full">
        <defs>
          <path id={id} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="font-mono" fontSize="12" fontWeight="700" fill="currentColor">
          <textPath href={`#${id}`} textLength="234" lengthAdjust="spacing">
            LIVE CLIENT SITES · KEEP SCROLLING ·
          </textPath>
        </text>
      </motion.svg>
      <ArrowDown className="size-5 sm:size-6" />
    </div>
  );
}

const DECK_SHOTS = clientSites.filter((s) => s.thumb && s.url);

/**
 * The live client sites as a deck that pins under the hero: each scroll step throws
 * the next site onto the pile while its name, category and number swap beside it.
 */
export function SiteWall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const shots = DECK_SHOTS;
  const total = shots.length;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    mass: 0.45,
    restDelta: 0.002,
  });
  const ghostX = useTransform(p, [0, 1], ["4%", "-58%"]);
  useMotionValueEvent(p, "change", (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.round(v * (total - 1))));
    setActive((prev) => (prev === i ? prev : i));
  });

  // Warm-decode deck thumbnails as soon as the user scrolls near this section so incoming cards
  // never stutter waiting for lazy horizontal decode on mobile.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let cancelled = false;
    const warm = () => {
      DECK_SHOTS.forEach((s, idx) => {
        if (!s.thumb || idx < 2) return;
        const img = new window.Image();
        img.decoding = "async";
        img.src = s.thumb;
        if (!cancelled) void img.decode?.().catch(() => {});
      });
    };
    if (typeof IntersectionObserver === "undefined") {
      warm();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          warm();
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [reduce]);

  const heading = (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="label-mono text-highlight">Real work</p>
        <Link
          to="/work"
          className="label-mono shrink-0 underline decoration-highlight decoration-2 underline-offset-4"
        >
          All sites
        </Link>
      </div>
      <Reveal
        as="h2"
        text="Live client sites"
        className="font-display mt-3 text-5xl sm:text-7xl xl:text-8xl"
      />
    </div>
  );

  // Without motion: a plain row to swipe through.
  if (reduce) {
    return (
      <section className="py-20 sm:py-28">
        <div className="shell">{heading}</div>
        <ul className="no-scrollbar mt-12 flex gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)]">
          {shots.map((s) => (
            <li key={s.name} className="w-[78vw] shrink-0 sm:w-[42vw] lg:w-[28vw]">
              <SiteCard site={s} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const site = shots[active];
  if (!site) return null;

  return (
    <section ref={ref} style={{ height: `${total * 36 + 100}svh` }} className="relative">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-clip pt-16 [contain:layout_style_paint]">
        <motion.p
          aria-hidden
          style={{ x: ghostX }}
          className="font-display pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap text-[42svh] text-foreground/[0.045] will-change-transform"
        >
          Real work · Live client sites · Real work
        </motion.p>

        <div className="shell relative grid gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-14 lg:gap-y-10">
          <div className="lg:self-end">{heading}</div>

          <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,var(--glow)_0%,transparent_68%)] sm:-inset-12"
            />
            <ul className="relative grid pt-12">
              {shots.map((s, i) => (
                <DeckCard
                  key={s.name}
                  site={s}
                  index={i}
                  total={total}
                  progress={p}
                  active={i === active}
                  visible={i >= active - 3 && i <= active + 2}
                  eager={i < 2 || (i >= active && i <= active + 3)}
                />
              ))}
            </ul>
            <SpinBadge
              progress={p}
              className="absolute -top-2 right-2 z-50 size-20 sm:-right-6 sm:size-28"
            />
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="flex items-end gap-4">
              <p
                className="font-display grid overflow-hidden text-6xl text-highlight sm:text-8xl"
                aria-hidden
              >
                <AnimatePresence initial={false}>
                  <motion.span
                    key={active}
                    className="[grid-area:1/1]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {String(active + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
              </p>
              <div className="mb-1.5 min-w-0 flex-1">
                <p className="label-mono text-muted-foreground" aria-hidden>
                  of {String(total).padStart(2, "0")}
                </p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-foreground/15">
                  <motion.div
                    style={{ scaleX: p }}
                    className="h-full origin-left rounded-full bg-highlight"
                  />
                </div>
              </div>
            </div>

            <div
              className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4"
              aria-live="polite"
            >
              <div className="grid min-h-[6.75rem] min-w-0 sm:min-h-[9.5rem]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={site.name}
                    className="min-w-0 [grid-area:1/1]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="font-display break-words text-4xl sm:text-6xl">{site.name}</h3>
                    <p className="label-mono mt-3 flex items-center gap-2 text-muted-foreground">
                      <SiteIcon category={site.category} className="size-3.5 shrink-0" />
                      <span className="min-w-0">{site.category}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <a
                href={site.url ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                aria-label={`Visit ${site.name}, opens ${site.domain} in a new tab`}
                className="group flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 hover:scale-110 active:scale-95 sm:size-16"
              >
                <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Code,
  Download,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import portrait from "@/assets/arayan-cutout.webp";
import { projects, site, type Project } from "@/data/site";
import { cn } from "@/lib/utils";
import { projectIcons } from "./icons";
import { Distort, Magnetic, Reveal, btn } from "./motion-bits";
import { LetterWall, Monogram, Scramble, useScramble } from "./type-fx";
import { BrowserFrame, Poster } from "./work-bits";

const toneClass: Record<Project["tone"], string> = {
  lime: "bg-lime text-ink",
  peach: "bg-peach text-ink",
  gold: "bg-gold text-ink",
  ink: "bg-ink text-lime border border-lime/30",
};

/* ---------- Rotating role line (pausable, off for reduced motion) ---------- */
function RoleRotator() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const roles = site.roles;

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % roles.length), 2400);
    return () => window.clearInterval(t);
  }, [reduce, paused, roles.length]);

  if (reduce) return <p className="text-xl font-medium sm:text-2xl">{roles.join(" · ")}</p>;

  return (
    <div className="flex items-center gap-3">
      <div
        role="region"
        aria-label={roles.join(", ")}
        className="relative min-h-14 min-w-0 flex-1 overflow-hidden sm:min-h-10"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            aria-hidden="true"
            key={i}
            className="absolute inset-x-0 top-0 text-xl font-semibold leading-tight text-highlight sm:whitespace-nowrap sm:text-3xl"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {roles[i]}
          </motion.span>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play role rotation" : "Pause role rotation"}
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
      >
        {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
      </button>
    </div>
  );
}

/* ---------- Hero ---------- */
const RING = "SHOPIFY · WEB · AI APPLICATIONS · ";
const rise = (delay: number, from: string) => ({
  initial: { y: from, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const, delay },
});

/** The name, set once per layer so the copies line up exactly: filled, recoloured inside the arch, outlined on top. */
function NameLayer({
  first,
  rest,
  firstStyle,
  restStyle,
  outline,
}: {
  first: string;
  rest: string;
  firstStyle: MotionStyle;
  restStyle: MotionStyle;
  outline?: boolean;
}) {
  return (
    <div className="absolute inset-0">
      {!outline && (
        <motion.div style={firstStyle} className="absolute inset-x-0 top-0 text-center">
          <motion.span
            className="font-display block whitespace-nowrap text-[min(27vw,46svh)]"
            {...rise(0.1, "30%")}
          >
            {first}
          </motion.span>
        </motion.div>
      )}
      <motion.div style={restStyle} className="absolute inset-x-0 bottom-[1%] text-center">
        <motion.span
          className={cn(
            "font-display block whitespace-nowrap text-[min(16vw,27svh)]",
            outline && "text-outline [-webkit-text-stroke-width:0.018em]",
          )}
          {...rise(0.45, "60%")}
        >
          {rest}
        </motion.span>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 220]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const glowX = useTransform(sx, [-0.5, 0.5], [50, -50]);
  const glowY = useTransform(sy, [-0.5, 0.5], [30, -30]);
  const backX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const frontX = useTransform(sx, [-0.5, 0.5], [-26, 26]);
  const frameTilt = useTransform(sx, [-0.5, 0.5], [-4, 4]);
  const nearX = useTransform(sx, [-0.5, 0.5], [-46, 46]);
  const nearY = useTransform(sy, [-0.5, 0.5], [-30, 30]);
  const farX = useTransform(sx, [-0.5, 0.5], [28, -28]);
  const farY = useTransform(sy, [-0.5, 0.5], [18, -18]);

  const [first] = useScramble(site.firstName, 0.25);
  const [rest] = useScramble(site.restName, 0.6);
  const name = {
    first,
    rest,
    firstStyle: { y: backY, x: backX },
    restStyle: { y: frontY, x: frontX },
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const chip = "flex size-12 items-center justify-center shadow-xl sm:size-14";
  const bob = (delay: number) => ({
    animate: { y: [0, -12, 0] },
    transition: { duration: 4.5, ease: "easeInOut" as const, repeat: Infinity, delay },
  });

  return (
    <section ref={ref} onPointerMove={onMove} className="relative isolate overflow-hidden pt-24">
      <h1 className="sr-only">{site.name}</h1>
      <motion.div style={{ y: backY }} className="absolute inset-x-0 top-0 -z-10 h-[92%]">
        <LetterWall
          text={site.name}
          className="size-full [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_62%,transparent)]"
        />
      </motion.div>

      <div className="shell label-mono grid grid-cols-[1fr_auto_1fr] text-muted-foreground">
        <span>Portfolio</span>
        <span className="hidden sm:inline">Shopify · Web · AI applications</span>
        <span className="col-start-3 justify-self-end">Scroll ↓</span>
      </div>

      <div
        aria-hidden
        className="pointer-events-none relative mx-auto mt-2 h-(--hh) w-full [--hh:clamp(440px,66svh,860px)]"
      >
        {/* Filled name */}
        <div className="absolute inset-0 text-foreground">
          <NameLayer {...name} />
        </div>

        {/* Glow and tilting dashed frame */}
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute left-1/2 top-[26%] aspect-square h-[72%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--glow)_0%,transparent_70%)]"
        />
        <motion.div
          style={{ rotate: frameTilt }}
          className="absolute -bottom-[3%] left-1/2 top-[29%] w-[calc(var(--hh)*0.76)] origin-bottom -translate-x-1/2 rounded-t-full border-2 border-dashed border-gold/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        />

        {/* Arch: the name changes colour where it passes behind it */}
        <motion.div
          className="absolute bottom-0 left-1/2 top-[34%] w-[calc(var(--hh)*0.66)] -translate-x-1/2 overflow-hidden rounded-t-full bg-foreground text-background"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(var(--background)_1.5px,transparent_1.5px)] bg-[size:18px_18px] opacity-15" />
          <div className="absolute left-1/2 top-[calc(var(--hh)*-0.34)] h-(--hh) w-screen -translate-x-1/2">
            <NameLayer {...name} />
          </div>
        </motion.div>

        {/* Portrait cutout standing in front of the arch */}
        <div className="absolute bottom-0 left-1/2 top-[18%] w-[calc(var(--hh)*0.72)] -translate-x-1/2 [perspective:1200px]">
          <motion.div
            style={{ rotateX, rotateY }}
            className="flex size-full origin-bottom justify-center"
          >
            <motion.img
              src={portrait}
              alt="Arayan Kumar Shaw"
              width={666}
              height={1277}
              fetchPriority="high"
              decoding="async"
              className="h-full w-auto max-w-none select-none object-contain object-bottom drop-shadow-[0_24px_32px_rgba(0,0,0,0.45)]"
              draggable={false}
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>

        {/* Outline of the last name, drawn across him */}
        <div className="absolute inset-0 text-ink">
          <NameLayer {...name} outline />
        </div>

        {/* Spinning badge */}
        <motion.div
          style={{ x: farX, y: farY }}
          className="absolute left-[max(0.5rem,calc(50%-var(--hh)*0.5))] top-[25%] size-24 sm:size-28"
        >
          <motion.div
            className="size-full"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: 1.2 }}
          >
            <motion.div style={{ rotate: spin }} className="size-full">
              <motion.svg
                viewBox="0 0 120 120"
                className="size-full rounded-full bg-lime fill-ink"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, ease: "linear", repeat: Infinity }}
              >
                <defs>
                  <path id="hero-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                </defs>
                <text className="font-mono text-[12px] font-medium tracking-[0.14em]">
                  <textPath href="#hero-ring">{RING}</textPath>
                </text>
              </motion.svg>
            </motion.div>
            <Sparkles className="absolute inset-0 m-auto size-7 text-ink" />
          </motion.div>
        </motion.div>

        {/* Floating icons */}
        <motion.div
          style={{ x: nearX, y: nearY }}
          className="absolute left-[min(calc(100%-4rem),calc(50%+var(--hh)*0.3))] top-[40%]"
        >
          <motion.span {...bob(0)} className={cn(chip, "rounded-2xl bg-gold text-ink")}>
            <ShoppingBag className="size-6" />
          </motion.span>
        </motion.div>
        <motion.div
          style={{ x: farX, y: nearY }}
          className="absolute bottom-[24%] left-[max(0.75rem,calc(50%-var(--hh)*0.44))]"
        >
          <motion.span {...bob(1.2)} className={cn(chip, "rounded-2xl bg-lime text-ink")}>
            <Code className="size-6" />
          </motion.span>
        </motion.div>
      </div>

      <div className="shell relative z-10 grid gap-8 pb-16 pt-8 md:grid-cols-2 md:items-end md:pb-24">
        <div className="min-w-0">
          <RoleRotator />
          <p className="mt-4 max-w-md text-lg text-muted-foreground">{site.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Magnetic>
            <Link to="/work" className={btn.primary}>
              View work <ArrowDown className="size-4 -rotate-90" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/contact" className={btn.outline}>
              Contact
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={site.resumeUrl} download={site.resumeFilename} className={btn.outline}>
              Download resume <Download className="size-4" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

/* ---------- Project poster card ---------- */
export function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project;
  index: number;
  className?: string;
}) {
  const Icon = projectIcons[project.icon];
  const first = project.links[0];
  const domain = first
    ? first.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : project.kind;
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      data-cursor="view"
      className={cn("group block", className)}
    >
      <Distort
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-6",
          toneClass[project.tone],
        )}
      >
        <div className="label-mono flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full border border-current">
              <Icon aria-hidden className="size-4" />
            </span>
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.label && (
            <span className="rounded-full border border-current px-3 py-1">{project.label}</span>
          )}
        </div>
        <BrowserFrame
          src={project.thumb ?? null}
          alt={`${project.name} screen`}
          domain={domain}
          className="mt-5 origin-bottom-left -rotate-2 transition-transform duration-700 ease-out group-hover:rotate-0 group-hover:scale-[1.02]"
        >
          <Poster
            name={project.name}
            label={project.label ?? project.kind}
            icon={<Icon aria-hidden className="size-5" />}
          />
        </BrowserFrame>
        <div className="mt-6 flex flex-1 flex-col justify-end">
          <p className="font-display break-words text-5xl">{project.name}</p>
          <p className="mt-3 text-base font-medium">{project.kind}</p>
          <ul className="label-mono mt-3 flex flex-wrap gap-x-3 gap-y-1 opacity-80">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </Distort>
    </Link>
  );
}

/* ---------- Horizontal-scroll project showcase ---------- */
export function Showcase() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [range, setRange] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setPinned(mq.matches && !reduce);
      const t = trackRef.current;
      if (t) setRange(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -range]);

  const heading = (
    <div className="shell flex items-end justify-between gap-6">
      <div>
        <p className="label-mono text-highlight">Personal projects</p>
        <Reveal as="h2" text="Projects" className="font-display mt-3 text-7xl sm:text-8xl" />
      </div>
      <Link
        to="/work"
        className="label-mono mb-2 shrink-0 underline decoration-highlight decoration-2 underline-offset-4"
      >
        All work
      </Link>
    </div>
  );
  const cards = projects.map((p, i) => (
    <ProjectCard
      key={p.slug}
      project={p}
      index={i}
      className="w-[78vw] shrink-0 snap-center sm:w-[46vw] lg:w-[27vw]"
    />
  ));

  if (!pinned) {
    return (
      <section ref={sectionRef} className="py-20">
        {heading}
        <div
          ref={trackRef}
          data-lenis-prevent-touch
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-4"
        >
          {cards}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} style={{ height: `calc(100vh + ${range}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 overflow-hidden pt-16">
        {heading}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-6 px-[clamp(1.25rem,4vw,3.5rem)]"
        >
          {cards}
          <Link
            to="/work"
            className="flex w-[27vw] shrink-0 flex-col items-start justify-end rounded-3xl border border-border p-8 transition-colors hover:bg-foreground hover:text-background"
          >
            <ArrowUpRight className="size-12" />
            <span className="font-display mt-6 text-7xl">See all work</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/** Page title that rises into place while its letters shuffle. Hover shuffles it again. */
export function PageTitle({ text, className }: { text: string; className?: string }) {
  return (
    <h1
      aria-label={text}
      className={cn(
        "font-display pointer-events-auto mt-4 w-fit max-w-full overflow-hidden pb-[0.1em] pt-[0.06em] text-[17vw] lg:text-[11rem]",
        className,
      )}
    >
      <motion.span
        aria-hidden
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <Scramble text={text} delay={0.3} />
      </motion.span>
    </h1>
  );
}

export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden">
      <LetterWall
        text={title}
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <Monogram
        delay={0.3}
        className="pointer-events-none absolute top-20 -right-8 -z-10 h-32 text-highlight opacity-35 sm:top-24 sm:-right-[2%] sm:h-[72%] sm:opacity-70"
      />
      <div className="shell pointer-events-none pb-12 pt-36 sm:pt-44">
        <p className="label-mono text-highlight">{label}</p>
        <PageTitle text={title} />
        {intro && (
          <p className="pointer-events-auto mt-6 w-fit max-w-2xl text-lg text-muted-foreground">
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}

import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  Code,
  GraduationCap,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useId, useRef } from "react";

import { cn } from "@/lib/utils";

import courtPhoto from "@/assets/arayan-court-cutout.webp";
import { certifications, education, jobSimulations, site, skillGroups, story } from "@/data/site";
import { skillIcons } from "./icons";
import { FadeIn, Magnetic, Reveal, btn } from "./motion-bits";

/* ---------- Education, kept apart from professional work ---------- */
export function Education() {
  return (
    <section className="shell py-20 sm:py-28">
      <p className="label-mono text-highlight">Education</p>
      <Reveal as="h2" text="Where I studied" className="font-display mt-3 text-6xl sm:text-8xl" />

      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <FadeIn>
          <div className="relative h-full overflow-hidden rounded-3xl bg-lime p-7 text-ink sm:p-10">
            <motion.span
              aria-hidden
              className="absolute -right-20 -top-20 size-72 rounded-full border-2 border-dashed border-ink/35"
              animate={{ rotate: 360 }}
              transition={{ duration: 50, ease: "linear", repeat: Infinity }}
            />
            <span className="absolute right-7 top-7 flex size-20 items-center justify-center rounded-full bg-ink text-lime sm:right-10 sm:top-10 sm:size-24">
              <GraduationCap aria-hidden className="size-10 sm:size-12" />
            </span>
            <p className="label-mono">{education.period}</p>
            <h3 className="font-display mt-28 text-5xl sm:mt-32 sm:text-7xl">{education.degree}</h3>
            <p className="mt-4 max-w-lg text-lg font-medium">{education.school}</p>
            <p className="label-mono mt-6 inline-flex rounded-full bg-ink px-4 py-2 text-lime">
              {education.grade}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="h-full rounded-3xl border border-border p-7 sm:p-8">
            <p className="label-mono flex items-center gap-2 text-highlight">
              <Award aria-hidden className="size-4" /> Certifications
            </p>
            <ul className="mt-4 divide-y divide-border">
              {certifications.map((c) => (
                <li
                  key={c.name}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3.5"
                >
                  <BadgeCheck aria-hidden className="size-5 text-highlight" />
                  <span className="min-w-0 font-medium">{c.name}</span>
                  <span className="label-mono shrink-0 text-muted-foreground">{c.date}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-dashed border-border p-4">
              <p className="label-mono text-muted-foreground">
                Virtual job simulations (not certifications)
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {jobSimulations.map((j) => (
                  <li
                    key={j}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm"
                  >
                    <Building2 aria-hidden className="size-3.5" /> {j}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ---------- Skills, grouped with an icon each ---------- */
export function SkillsBento() {
  return (
    <section className="shell py-20 sm:py-28">
      <p className="label-mono text-highlight">Skills</p>
      <Reveal as="h2" text="Tools I work with" className="font-display mt-3 text-6xl sm:text-8xl" />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = skillIcons[g.icon];
          return (
            <li key={g.title}>
              <FadeIn delay={(i % 3) * 0.08} className="h-full">
                <div className="group h-full rounded-3xl border border-border p-6 transition-colors duration-500 hover:border-lime hover:bg-lime hover:text-ink sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-lime text-ink transition-all duration-500 group-hover:rotate-12 group-hover:bg-ink group-hover:text-lime">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <span className="label-mono text-muted-foreground group-hover:text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-4xl">{g.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-current/30 px-3 py-1 text-sm font-medium"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- About teaser: the photo pops out of its frame ---------- */
const float = (delay: number) => ({
  animate: { y: [0, -12, 0] },
  transition: { duration: 4.5, ease: "easeInOut" as const, repeat: Infinity, delay },
});

/** The court photo popping out of a lime panel, with the spinning badge and floating icons. */
export function PortraitPop({ className, priority }: { className?: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const ringId = useId();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.6], ["14%", "0%"]);
  const tilt = useTransform(scrollYProgress, [0, 1], [-6, 4]);
  const ring = "SHOPIFY · WEB · AI APPLICATIONS · ";

  return (
    <div ref={ref} className={cn("relative mx-auto aspect-[4/5] w-full max-w-md", className)}>
      {/* Tilting backdrop */}
      <motion.div
        aria-hidden
        style={{ rotate: tilt }}
        className="absolute -inset-x-[4%] -bottom-[4%] top-[16%] rounded-[3rem] border-2 border-dashed border-gold/70"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 top-[20%] overflow-hidden rounded-[2.5rem] bg-lime"
      >
        <div className="absolute inset-0 bg-[radial-gradient(var(--ink)_1.5px,transparent_1.5px)] bg-[size:18px_18px] opacity-15" />
      </div>
      {/* The cutout pops out of the lime panel */}
      <div className="absolute inset-x-0 bottom-0 top-[2%] overflow-hidden rounded-b-[2.5rem]">
        <motion.img
          style={{ y }}
          src={courtPhoto}
          alt="Arayan Kumar Shaw"
          width={445}
          height={1041}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          decoding="async"
          draggable={false}
          className="mx-auto h-full w-auto max-w-none select-none object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* Spinning badge */}
      <div className="absolute -left-2 top-[8%] size-28 sm:-left-8 sm:size-32">
        <motion.svg
          aria-hidden
          viewBox="0 0 120 120"
          className="size-full rounded-full bg-ink fill-lime"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        >
          <defs>
            <path id={ringId} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
          </defs>
          <text className="font-mono text-[10.5px] tracking-[0.18em]">
            <textPath href={`#${ringId}`}>{ring}</textPath>
          </text>
        </motion.svg>
        <Sparkles aria-hidden className="absolute inset-0 m-auto size-8 text-lime" />
      </div>

      {/* Floating icons */}
      <motion.span
        aria-hidden
        {...float(0)}
        className="absolute -right-2 top-[30%] flex size-14 items-center justify-center rounded-2xl bg-gold text-ink shadow-xl sm:-right-6"
      >
        <ShoppingBag className="size-6" />
      </motion.span>
      <motion.span
        aria-hidden
        {...float(1.2)}
        className="absolute -left-2 bottom-[18%] flex size-14 items-center justify-center rounded-2xl bg-peach text-ink shadow-xl sm:-left-6"
      >
        <Code className="size-6" />
      </motion.span>
      <motion.span
        aria-hidden
        {...float(2.1)}
        className="absolute -right-1 bottom-[8%] flex size-12 items-center justify-center rounded-full bg-ink text-lime shadow-xl sm:-right-4"
      >
        <Smartphone className="size-5" />
      </motion.span>
    </div>
  );
}

export function AboutTeaser() {
  return (
    <section className="shell grid gap-14 overflow-x-clip py-20 sm:py-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-16">
      <PortraitPop />

      <div>
        <p className="label-mono text-highlight">About</p>
        <Reveal
          as="h2"
          text="A developer with personality"
          className="font-display mt-3 text-6xl sm:text-7xl"
        />
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{story[0]}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {site.roles.map((r) => (
            <li key={r} className="label-mono rounded-full border border-border px-3 py-1.5">
              {r}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Magnetic>
            <Link to="/about" className={btn.outline}>
              More about me <ArrowUpRight className="size-4" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

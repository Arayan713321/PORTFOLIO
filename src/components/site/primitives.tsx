import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Reveal: directs attention by revealing content in reading order, once. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  index,
  label,
  title,
  intent,
  children,
  tone = "base",
  className,
  as = "h2",
}: {
  id?: string;
  index?: string;
  label?: string;
  title?: ReactNode;
  intent?: string;
  children: ReactNode;
  tone?: "base" | "surface";
  className?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 border-t border-border py-24 md:py-32",
        tone === "surface" ? "bg-surface" : "bg-background",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
        {(label || title) && (
          <Reveal className="mb-12 md:mb-16">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              {index && <span className="label-mono text-muted-foreground">{index}</span>}
              {label && <span className="label-mono text-primary">{label}</span>}
            </div>
            {title && (
              <Heading className="mt-4 max-w-3xl text-3xl leading-[1.05] md:text-5xl">
                {title}
              </Heading>
            )}
            {intent && (
              <p className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base">{intent}</p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="label-mono rounded-md border border-border px-2 py-1 text-muted-foreground">
      {children}
    </span>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1240px] px-6 md:px-10", className)}>{children}</div>
  );
}
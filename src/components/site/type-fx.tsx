import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/* Typographic effects shared by the hero, the page headers and the intro. */

const FACES = [
  "font-display",
  "font-serif",
  "font-mono font-medium",
  "font-sans font-bold",
  "font-serif italic",
  "font-[family-name:var(--font-display)] font-normal",
];
const COLS = 12;
const ROWS = 16;

/**
 * A wall of the given text's letters in mixed typefaces. Columns drift up and down
 * forever, a few letters flash on their own, and the pointer leaves a fading trail.
 */
export function LetterWall({ text, className }: { text: string; className?: string }) {
  const letters = text
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .split("");
  if (letters.length === 0) return null;
  return (
    <div
      aria-hidden
      className={cn(
        "grid grid-cols-5 overflow-hidden text-[11vw] leading-none select-none sm:grid-cols-8 sm:text-[7vw] lg:grid-cols-12 lg:text-[4.6vw]",
        className,
      )}
    >
      {Array.from({ length: COLS }, (_, c) => (
        <div
          key={c}
          className={cn("min-w-0", c >= 8 ? "hidden lg:block" : c >= 5 && "hidden sm:block")}
        >
          <div
            className="wall-col flex flex-col"
            style={{
              animationDuration: `${34 + ((c * 7) % 5) * 8}s`,
              animationDirection: c % 2 ? "reverse" : "normal",
            }}
          >
            {[0, 1].map((copy) =>
              Array.from({ length: ROWS }, (_, r) => {
                const hot = (c * 5 + r * 7) % 13 === 0;
                return (
                  <span
                    key={`${copy}-${r}`}
                    className={cn(
                      "flex h-[1.25em] items-center justify-center",
                      FACES[(c * 5 + r * 3) % FACES.length],
                      hot
                        ? "wall-hot text-highlight"
                        : "text-foreground/10 transition-colors duration-700 hover:text-highlight hover:duration-0",
                    )}
                    {...(hot
                      ? { style: { animationDelay: `${((c * 1.3 + r * 0.7) % 6).toFixed(1)}s` } }
                      : {})}
                  >
                    {letters[(c * 3 + r) % letters.length]}
                  </span>
                );
              }),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Text that shuffles through its own letters before settling. The hook lets several copies stay in step. */
export function useScramble(text: string, delay = 0): [string, () => void] {
  const [out, setOut] = useState(text);
  const timer = useRef<number | null>(null);

  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
  };

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pool = text.replace(/\s/g, "").split("");
    if (pool.length === 0) return;
    stop();
    let frame = 0;
    timer.current = window.setInterval(() => {
      frame += 1;
      const settled = Math.floor(frame / 3) - 3;
      setOut(
        text
          .split("")
          .map((ch, i) =>
            ch === " " || i < settled ? ch : (pool[Math.floor(Math.random() * pool.length)] ?? ch),
          )
          .join(""),
      );
      if (settled >= text.length) {
        stop();
        setOut(text);
      }
    }, 45);
  }, [text]);

  useEffect(() => {
    const t = window.setTimeout(run, delay * 1000);
    return () => {
      window.clearTimeout(t);
      stop();
      setOut(text);
    };
  }, [run, delay, text]);

  return [out, run];
}

export function Scramble({
  text,
  delay = 0,
  className,
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const [out, run] = useScramble(text, delay);
  return (
    <span className={className} onPointerEnter={run}>
      {out}
    </span>
  );
}

/** The letter A as one angular line that draws itself. */
export function Monogram({
  className,
  delay = 0,
  duration = 1.7,
  immediate = false,
}: {
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      fill="none"
      className={cn("overflow-visible", className)}
    >
      <motion.path
        d="M14 98 L50 4 L86 98 L26 58 L106 58"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinejoin="miter"
        initial={{ pathLength: 0 }}
        {...(immediate
          ? { animate: { pathLength: 1 } }
          : { whileInView: { pathLength: 1 }, viewport: { once: true } })}
        transition={{ duration, ease: [0.76, 0, 0.24, 1], delay }}
      />
    </svg>
  );
}

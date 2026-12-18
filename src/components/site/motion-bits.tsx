import { animate, motion, useMotionValue, useSpring } from "motion/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ElementType,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Kinetic word-by-word mask reveal. The full text stays readable to screen readers. */
export function Reveal({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const words = text.split(" ");
  const word = {
    hide: { y: "115%" },
    show: (i: number) => ({
      y: 0,
      transition: { duration: 0.9, ease: EASE, delay: delay + i * 0.045 },
    }),
  };
  return (
    <Tag aria-label={text} className={className}>
      {/* The observed element is the unclipped wrapper, so the reveal fires reliably. */}
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hide"
        {...(immediate ? { animate: "show" } : { whileInView: "show" })}
        viewport={{ once: true, amount: 0.2 }}
      >
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span className="inline-block" variants={word} custom={i}>
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Fade-and-rise for blocks as they scroll into view. */
export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Pulls its child toward the pointer (mouse only). */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}

/** Tilts its child in 3D toward the pointer (fine-pointer desktop only; pass-through on touch). */
export function Tilt({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  if (!fine) return <div className={className}>{children}</div>;
  return <TiltInner className={className}>{children}</TiltInner>;
}

function TiltInner({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 16 });
  const sry = useSpring(ry, { stiffness: 160, damping: 16 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -10);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/** Liquid distortion burst on hover, via an SVG displacement filter. */
export function Distort({ children, className }: { children: ReactNode; className?: string }) {
  const id = `distort-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const mapRef = useRef<SVGFEDisplacementMapElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const burst = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = boxRef.current;
    if (box) box.style.filter = `url(#${id})`;
    animate(0, 1, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (t) => {
        const scale = Math.sin(t * Math.PI) * 22;
        mapRef.current?.setAttribute("scale", scale.toFixed(2));
      },
      onComplete: () => {
        if (box) box.style.filter = "";
      },
    });
  };

  return (
    <div ref={boxRef} className={className} onPointerEnter={burst}>
      <svg aria-hidden className="pointer-events-none absolute size-0">
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="4" />
          <feDisplacementMap
            ref={mapRef}
            in="SourceGraphic"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      {children}
    </div>
  );
}

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (dupe: boolean) => (
    <ul
      {...(dupe ? { "aria-hidden": true } : {})}
      className={cn("flex shrink-0 items-center", dupe && "marquee-dupe")}
    >
      {items.map((s) => (
        <li key={s} className="flex items-center whitespace-nowrap">
          <span className="font-display px-5 text-4xl sm:text-6xl">{s}</span>
          <span aria-hidden className="size-3 rotate-45 bg-ink sm:size-4" />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      aria-hidden="true"
      className={cn("group overflow-hidden bg-lime py-4 text-ink sm:py-6", className)}
    >
      <div className="marquee-track flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export const btn = {
  primary:
    "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.04] active:scale-95",
  outline:
    "inline-flex items-center gap-2 rounded-full border border-foreground/30 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background",
};

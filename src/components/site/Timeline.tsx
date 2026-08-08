import { useState } from "react";
import { EXPERIENCE } from "@/data/site";
import { Chip, Reveal } from "./primitives";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Timeline() {
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggleExpand = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <ol className="relative border-l border-border">
      {EXPERIENCE.map((role, i) => {
        const isItemExpanded = expanded[i] ?? false;

        return (
          <li key={`${role.company}-${role.period}`} className="relative pb-14 last:pb-0 pl-8 md:pl-12">
            <Reveal delay={i * 0.05}>
              <span
                aria-hidden
                className="absolute top-2 -left-[4.5px] size-2 rounded-full bg-primary"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="label-mono text-muted-foreground">{role.period}</p>
                  <p className="label-mono text-muted-foreground">{role.mode}</p>
                </div>
                {isMobile && (
                  <button
                    type="button"
                    onClick={() => toggleExpand(i)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    <span>{isItemExpanded ? "Show Less" : "Show Details"}</span>
                    {isItemExpanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                  </button>
                )}
              </div>
              <h3 className="mt-3 text-xl md:text-2xl">{role.role}</h3>
              <p className="mt-1 text-sm text-primary font-medium">{role.company}</p>
              
              <AnimatePresence initial={false}>
                {(!isMobile || isItemExpanded) && (
                  <motion.div
                    {...(isMobile ? {
                      initial: { height: 0, opacity: 0 },
                      animate: { height: "auto", opacity: 1 },
                      exit: { height: 0, opacity: 0 }
                    } : {})}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-4 max-w-2xl space-y-2">
                      {role.bullets.map((b) => (
                        <li key={b} className="text-sm leading-relaxed text-muted-foreground">
                          {b}
                        </li>
                      ))}
                    </ul>
                    {role.clients && (
                      <p className="mt-4 text-sm text-muted-foreground">
                        <span className="label-mono text-[0.7rem] font-bold">Brands</span> · {role.clients.join(", ")}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {role.stack.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                    {role.outcome && (
                      <p className="mt-4 inline-block rounded-lg border border-primary/30 bg-primary/5 px-3 py-1.5 text-sm text-foreground">
                        {role.outcome}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
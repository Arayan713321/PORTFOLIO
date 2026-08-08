import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Terminal, RefreshCw, ExternalLink, CheckCircle2, ShieldCheck } from "lucide-react";
import { getWorkLog } from "@/lib/worklog.functions";
import { useIsMobile } from "@/hooks/use-mobile";

const DOC_URL =
  "https://docs.google.com/document/d/17g92ZF2vU4C3xRwl1hDkKXwVl_ivkCHWPmY-hIdLM9s/edit";

export function WorkLogPanel({ limit }: { limit?: number }) {
  const isMobile = useIsMobile();
  const [expandedLog, setExpandedLog] = useState(false);
  const fetchLog = useServerFn(getWorkLog);
  const { data, isPending, refetch, isRefetching } = useQuery({
    queryKey: ["work-log"],
    queryFn: () => fetchLog(),
    staleTime: 1000 * 60 * 10,
  });

  const [activeTab, setActiveTab] = useState<"all" | "shopify" | "ai">("all");

  if (isPending) {
    return (
      <div className="space-y-3 rounded-3xl border border-border/80 bg-surface/90 p-6 backdrop-blur-xl">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-16 animate-pulse rounded-2xl bg-elevated" />
        ))}
      </div>
    );
  }

  if (!data || data.records.length === 0) {
    return (
      <div className="rounded-3xl border border-border/80 bg-surface/90 p-8 shadow-xl backdrop-blur-2xl">
        <div className="flex items-center gap-3">
          <Terminal className="size-5 text-primary" />
          <h3 className="font-display text-xl font-semibold">Live Production Log</h3>
        </div>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          Active production deployments, client theme refactors, and AI integrations synced from the live working document.
        </p>
        <a
          href={DOC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-md transition-transform hover:scale-[1.02]"
        >
          Open Working Document <ArrowUpRight className="size-4" strokeWidth={2} />
        </a>
      </div>
    );
  }

  const rawRecords = limit ? data.records.slice(0, limit) : data.records;
  const records = rawRecords.filter((r) => {
    if (activeTab === "shopify") return r.category.toLowerCase().includes("shopify") || r.category.toLowerCase().includes("commerce");
    if (activeTab === "ai") return r.category.toLowerCase().includes("ai") || r.category.toLowerCase().includes("react");
    return true;
  });

  const visibleRecords = (isMobile && !expandedLog) ? records.slice(0, 2) : records;

  return (
    <div className="space-y-6">
      {/* Terminal Header & Sync Status */}
      <div className="flex flex-col gap-4 rounded-3xl border border-border/80 bg-surface/95 p-6 md:p-8 shadow-xl backdrop-blur-2xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <Terminal className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  Active Production Work Stream
                </h3>
              </div>
              <p className="label-mono text-[0.65rem] text-muted-foreground mt-0.5">
                Synced Live · {data.records.length} Verified Deployments & Projects
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3.5 py-2 text-xs font-mono font-medium text-foreground transition-all hover:border-primary hover:text-primary"
            >
              <RefreshCw className={`size-3.5 ${isRefetching ? "animate-spin text-primary" : ""}`} />
              <span>Sync</span>
            </button>
            <a
              href={DOC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary/10 border border-primary/20 px-3.5 py-2 text-xs font-mono font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <span>Source Doc</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {[
            { id: "all", label: "All Active Logs" },
            { id: "shopify", label: "Shopify & Stores" },
            { id: "ai", label: "AI & Web Apps" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-mono font-medium transition-all ${
                activeTab === tab.id
                  ? "border-primary bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "border-border/80 bg-background text-muted-foreground hover:border-foreground/50 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Interactive Log Feed */}
        <div className="space-y-3 pt-2">
          {visibleRecords.map((record) => (
            <div
              key={record.id}
              className="group flex flex-col gap-3 rounded-2xl border border-border/60 bg-background/60 p-4 transition-all hover:border-primary/50 hover:bg-background hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <ShieldCheck className="size-4 text-emerald-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-display text-base font-medium text-foreground transition-colors group-hover:text-primary">
                    {record.name}
                  </h4>
                  <p className="label-mono text-[0.65rem] text-muted-foreground mt-0.5">
                    {[record.company, record.role].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0">
                <span className="label-mono rounded-lg border border-border/80 bg-surface px-2.5 py-1 text-[0.65rem] text-foreground/80">
                  {record.category}
                </span>

                {record.link ? (
                  <a
                    href={record.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-medium text-primary hover:underline"
                  >
                    <span>Live URL</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="label-mono text-[0.65rem] text-muted-foreground">
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {isMobile && records.length > 2 && (
          <div className="mt-4 pt-2 border-t border-border/40 text-center">
            <button
              type="button"
              onClick={() => setExpandedLog((e) => !e)}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <span>{expandedLog ? "Show Less Updates" : "Show All Updates"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
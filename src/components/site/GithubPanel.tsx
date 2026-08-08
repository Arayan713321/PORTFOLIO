import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Star, GitBranch, Users, Code2, Github } from "lucide-react";
import { getGithubSnapshot } from "@/lib/github.functions";
import { PERSONAL } from "@/data/site";
import { Reveal } from "./primitives";
import { useIsMobile } from "@/hooks/use-mobile";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-amber-400",
  Dart: "bg-cyan-500",
  HTML: "bg-orange-500",
  CSS: "bg-purple-500",
  Python: "bg-emerald-500",
  Liquid: "bg-pink-500",
};

export function GithubPanel() {
  const isMobile = useIsMobile();
  const [expandedRepos, setExpandedRepos] = useState(false);
  const fetchSnapshot = useServerFn(getGithubSnapshot);
  const { data, isPending } = useQuery({
    queryKey: ["github-snapshot"],
    queryFn: () => fetchSnapshot(),
    staleTime: 1000 * 60 * 30,
  });

  if (isPending) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-elevated" />
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-3xl border border-border/80 bg-surface/90 p-8 shadow-xl backdrop-blur-2xl">
        <p className="text-sm text-muted-foreground">
          Live GitHub telemetry is currently unavailable.{" "}
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium underline underline-offset-4"
          >
            Open profile @{PERSONAL.githubHandle} on GitHub directly
          </a>
          .
        </p>
      </div>
    );
  }

  const maxCount = Math.max(...data.languages.map((l) => l.count), 1);

  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Public Repositories", value: data.publicRepos, icon: GitBranch, accent: "text-blue-500" },
          { label: "Stars Earned", value: data.totalStars, icon: Star, accent: "text-amber-500" },
          { label: "Community Followers", value: data.followers, icon: Users, accent: "text-purple-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.label}>
              <div className="group relative overflow-hidden rounded-3xl border border-border/80 bg-surface/90 p-6 shadow-md backdrop-blur-xl transition-all hover:border-primary/50 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="label-mono text-muted-foreground">{s.label}</span>
                  <Icon className={`size-5 ${s.accent} transition-transform group-hover:scale-110`} />
                </div>
                <p className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                  {s.value}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Language Breakdown */}
        <Reveal className="rounded-3xl border border-border/80 bg-surface/90 p-6 md:p-8 shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-2 mb-6">
            <Code2 className="size-4 text-primary" />
            <p className="label-mono text-primary font-semibold">Language Breakdown Across Repos</p>
          </div>
          <ul className="space-y-4">
            {data.languages.map((l) => {
              const bgClass = LANG_COLORS[l.name] || "bg-primary";
              return (
                <li key={l.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span className="flex items-center gap-2">
                      <span className={`size-2.5 rounded-full ${bgClass}`} />
                      <span className="text-foreground">{l.name}</span>
                    </span>
                    <span className="label-mono text-muted-foreground">{l.count} repos</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-elevated">
                    <div
                      className={`h-full rounded-full ${bgClass} transition-all duration-700`}
                      style={{ width: `${(l.count / maxCount) * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Recently Pushed Repos */}
        <Reveal delay={0.05} className="rounded-3xl border border-border/80 bg-surface/90 p-6 md:p-8 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Github className="size-4 text-primary" />
              <p className="label-mono text-primary font-semibold">Recent GitHub Repos</p>
            </div>
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono text-[0.65rem] text-primary hover:underline flex items-center gap-1"
            >
              View GitHub Profile <ArrowUpRight className="size-3" />
            </a>
          </div>

          <ul className="divide-y divide-border/60">
            {((isMobile && !expandedRepos) ? data.repos.slice(0, 3) : data.repos).map((r) => (
              <li key={r.name}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-3.5 transition-colors hover:bg-background/40 px-2 rounded-xl"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-display text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {r.name}
                      <ArrowUpRight className="size-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                    </span>
                    {r.description && (
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                        {r.description}
                      </span>
                    )}
                  </span>
                  <span className="label-mono flex shrink-0 items-center gap-3 text-muted-foreground text-xs">
                    {r.language && <span className="font-mono text-foreground/80">{r.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3 text-amber-500 fill-amber-500/20" />
                      {r.stars}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          
          {isMobile && (
            <div className="mt-4 pt-2 border-t border-border/40 text-center">
              <button
                type="button"
                onClick={() => setExpandedRepos((e) => !e)}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary hover:text-primary/80 transition-colors"
              >
                <span>{expandedRepos ? "Show Less Repositories" : "Show All Repositories"}</span>
              </button>
            </div>
          )}
        </Reveal>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
        <p className="label-mono text-muted-foreground text-xs text-center sm:text-left">
          Synced live via GitHub API · @{data.handle}
        </p>
        <a
          href={PERSONAL.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-surface border border-border px-4 py-2 text-xs font-mono font-medium hover:border-foreground transition-all w-full sm:w-auto"
        >
          <Github className="size-3.5" /> Follow @{PERSONAL.githubHandle}
        </a>
      </div>
    </div>
  );
}
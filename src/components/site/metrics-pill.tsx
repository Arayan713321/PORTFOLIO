import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Eye, Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import type { PublicMetrics } from "@/lib/analytics.core";
import { getPublicMetrics, togglePortfolioLike, trackPageView } from "@/lib/analytics.functions";
import { cn } from "@/lib/utils";

const METRICS_QUERY_KEY = ["site-metrics"] as const;
const OWNER_IGNORE_KEY = "aks_owner_ignore";
const LIKED_LOCAL_KEY = "aks_liked";

function readFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeFlag(key: string, value: boolean) {
  try {
    if (value) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);
  } catch {
    /* storage unavailable */
  }
}

/** Records one page view per route change on the client without blocking rendering or counting owners. */
export function PageViewTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const recordView = useServerFn(trackPageView);
  const queryClient = useQueryClient();
  const sentInitialRef = useRef(false);

  useEffect(() => {
    if (pathname.startsWith("/owner")) return;
    if (readFlag(OWNER_IGNORE_KEY)) return;

    const referrer =
      !sentInitialRef.current && typeof document !== "undefined" ? document.referrer : "";
    sentInitialRef.current = true;

    let cancelled = false;
    void recordView({
      data: {
        path: pathname,
        ...(referrer ? { referrer } : {}),
        ignoreOwner: readFlag(OWNER_IGNORE_KEY),
      },
    })
      .then((res) => {
        if (!cancelled && res.ok) {
          queryClient.setQueryData(METRICS_QUERY_KEY, res);
          writeFlag(LIKED_LOCAL_KEY, res.data.liked);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [pathname, queryClient, recordView]);

  return null;
}

type MetricsResponse = { ok: true; data: PublicMetrics } | { ok: false };

/** Compact public view and like pill. Hides itself cleanly if the backend is unavailable. */
export function MetricsPill({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const queryClient = useQueryClient();
  const fetchMetrics = useServerFn(getPublicMetrics);
  const sendLikeToggle = useServerFn(togglePortfolioLike);

  const query = useQuery<MetricsResponse>({
    queryKey: METRICS_QUERY_KEY,
    queryFn: () => fetchMetrics(),
    staleTime: 60_000,
    retry: false,
  });

  const likeMutation = useMutation({
    mutationFn: () =>
      sendLikeToggle({
        data: { ignoreOwner: readFlag(OWNER_IGNORE_KEY) },
      }),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: METRICS_QUERY_KEY });
      const previous = queryClient.getQueryData<MetricsResponse>(METRICS_QUERY_KEY);
      if (previous && previous.ok) {
        const nextLiked = !previous.data.liked;
        const nextLikes = Math.max(0, previous.data.likes + (nextLiked ? 1 : -1));
        writeFlag(LIKED_LOCAL_KEY, nextLiked);
        queryClient.setQueryData<MetricsResponse>(METRICS_QUERY_KEY, {
          ok: true,
          data: { ...previous.data, liked: nextLiked, likes: nextLikes },
        });
      }
      return { previous };
    },
    onSuccess: (res) => {
      if (res.ok) {
        queryClient.setQueryData<MetricsResponse>(METRICS_QUERY_KEY, res);
        writeFlag(LIKED_LOCAL_KEY, res.data.liked);
      }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(METRICS_QUERY_KEY, ctx.previous);
        if (ctx.previous.ok) writeFlag(LIKED_LOCAL_KEY, ctx.previous.data.liked);
      }
    },
  });

  if (query.isPending) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "inline-flex min-h-11 w-36 animate-pulse items-center rounded-full border border-border bg-card/50 px-3",
          className,
        )}
      />
    );
  }

  if (!query.data || !query.data.ok) {
    return null;
  }

  const { views, likes } = query.data.data;
  const liked = query.data.data.liked || readFlag(LIKED_LOCAL_KEY);

  return (
    <div
      className={cn(
        "inline-flex min-h-11 flex-wrap items-center gap-1 rounded-full border border-border bg-background/70 p-1 pl-3.5 pr-1.5 backdrop-blur-sm",
        className,
      )}
    >
      <span
        className="label-mono inline-flex items-center gap-1.5 text-muted-foreground"
        aria-live="polite"
      >
        <Eye aria-hidden="true" className="size-3.5 shrink-0 text-highlight" />
        <span className="tabular-nums">{views.toLocaleString()}</span>
        <span className="sr-only">portfolio views</span>
      </span>

      <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-border" />

      <button
        type="button"
        onClick={() => likeMutation.mutate()}
        disabled={likeMutation.isPending}
        aria-pressed={liked}
        aria-label="Like this portfolio"
        className={cn(
          "label-mono inline-flex min-h-9 min-w-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          liked ? "bg-lime text-ink" : "text-foreground hover:bg-foreground/10",
        )}
      >
        <motion.span
          aria-hidden="true"
          {...(reduce ? {} : { animate: liked ? { scale: [1, 1.32, 1] } : { scale: 1 } })}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          <Heart className={cn("size-3.5", liked && "fill-current")} />
        </motion.span>
        <span className="tabular-nums" aria-live="polite">
          {likes.toLocaleString()}
        </span>
      </button>
    </div>
  );
}

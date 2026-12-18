import { createHash, timingSafeEqual } from "node:crypto";

export const OWNER_EMAIL = "arayan713321@gmail.com";

const BOT_UA_RE =
  /bot\b|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|slackbot|discordbot|linkedinbot|embedly|quora|pinterest|curl\/|wget\/|python-requests|python-urllib|axios\/|node-fetch|lighthouse|ahrefs|semrush|uptime|pingdom|vercel-screenshot/i;

export function isBotUserAgent(ua: string | null | undefined): boolean {
  if (!ua || ua.trim().length < 8) return true;
  return BOT_UA_RE.test(ua);
}

export function isPrefetchRequest(headers: {
  purpose?: string | undefined;
  secPurpose?: string | undefined;
  xPurpose?: string | undefined;
  xMoz?: string | undefined;
}): boolean {
  const vals = [headers.purpose, headers.secPurpose, headers.xPurpose, headers.xMoz]
    .filter(Boolean)
    .map((v) => v!.toLowerCase());
  return vals.some((v) => v.includes("prefetch") || v.includes("preview"));
}

export function computeVisitorHash(ip: string, ua: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${ip}:${ua}`).digest("hex");
}

export function constantTimeMatch(
  a: string | null | undefined,
  b: string | null | undefined,
): boolean {
  if (!a || !b) return false;
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function sanitizePath(raw: string): string {
  const cleaned = raw.split("?")[0]?.split("#")[0]?.trim() || "/";
  if (!cleaned.startsWith("/")) return "/";
  return cleaned.slice(0, 120);
}

export function sanitizeReferrerHost(
  raw: string | null | undefined,
  selfHost?: string | null,
): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase().slice(0, 120);
    if (!host) return null;
    if (selfHost && host === selfHost.toLowerCase().split(":")[0]) return null;
    return host;
  } catch {
    return null;
  }
}

export function sanitizeCountry(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const code = raw.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) ? code : null;
}

export function currentUtcDay(nowMs = Date.now()): string {
  return new Date(nowMs).toISOString().slice(0, 10);
}

export class SlidingRateLimiter {
  private readonly hits = new Map<string, number[]>();
  constructor(
    private readonly maxRequests = 20,
    private readonly windowMs = 60_000,
    private readonly nowFn: () => number = () => Date.now(),
  ) {}

  allow(key: string): boolean {
    const now = this.nowFn();
    const list = this.hits.get(key) ?? [];
    const fresh = list.filter((ts) => now - ts < this.windowMs);
    if (fresh.length >= this.maxRequests) {
      this.hits.set(key, fresh);
      return false;
    }
    fresh.push(now);
    this.hits.set(key, fresh);
    return true;
  }
}

export type PublicMetrics = {
  views: number;
  likes: number;
  liked: boolean;
};

export type ViewRow = {
  day: string;
  path: string;
  referrer_host: string | null;
  country: string | null;
};

export type LikeRow = {
  id: string;
  country: string | null;
  created_at: string;
};

export interface AnalyticsStore {
  getTotals(visitorHash: string): Promise<PublicMetrics>;
  insertViewOncePerDay(input: {
    visitorHash: string;
    day: string;
    path: string;
    referrerHost: string | null;
    country: string | null;
  }): Promise<boolean>;
  hasLike(visitorHash: string): Promise<boolean>;
  addLike(input: { visitorHash: string; country: string | null }): Promise<void>;
  removeLike(visitorHash: string): Promise<void>;
  listViewsSince(startDay: string): Promise<ViewRow[]>;
  listRecentLikes(limit: number): Promise<LikeRow[]>;
}

export type OwnerDashboardData = {
  totalViews: number;
  totalLikes: number;
  dailyViews: { day: string; views: number }[];
  topPages: { path: string; count: number }[];
  topReferrers: { host: string; count: number }[];
  countries: { country: string; count: number }[];
  recentLikes: { id: string; country: string | null; createdAt: string }[];
};

export function createAnalyticsService(
  store: AnalyticsStore,
  limiter = new SlidingRateLimiter(20, 60_000),
) {
  return {
    async getMetrics(visitorHash: string): Promise<PublicMetrics> {
      return store.getTotals(visitorHash);
    },

    async recordView(params: {
      visitorHash: string;
      userAgent: string | null | undefined;
      isPrefetch: boolean;
      isOwner: boolean;
      path: string;
      referrerHost: string | null;
      country: string | null;
      day?: string;
    }): Promise<{ counted: boolean; rateLimited?: boolean } & PublicMetrics> {
      if (params.isOwner || params.isPrefetch || isBotUserAgent(params.userAgent)) {
        const current = await store.getTotals(params.visitorHash);
        return { counted: false, ...current };
      }

      if (!limiter.allow(`view:${params.visitorHash}`)) {
        const current = await store.getTotals(params.visitorHash);
        return { counted: false, rateLimited: true, ...current };
      }

      const day = params.day ?? currentUtcDay();
      const counted = await store.insertViewOncePerDay({
        visitorHash: params.visitorHash,
        day,
        path: sanitizePath(params.path),
        referrerHost: params.referrerHost,
        country: sanitizeCountry(params.country),
      });
      const totals = await store.getTotals(params.visitorHash);
      return { counted, ...totals };
    },

    async toggleLike(params: {
      visitorHash: string;
      userAgent: string | null | undefined;
      isOwner: boolean;
      country: string | null;
    }): Promise<{ rateLimited?: boolean } & PublicMetrics> {
      if (params.isOwner || isBotUserAgent(params.userAgent)) {
        return store.getTotals(params.visitorHash);
      }

      if (!limiter.allow(`like:${params.visitorHash}`)) {
        const current = await store.getTotals(params.visitorHash);
        return { rateLimited: true, ...current };
      }

      const alreadyLiked = await store.hasLike(params.visitorHash);
      if (alreadyLiked) {
        await store.removeLike(params.visitorHash);
      } else {
        await store.addLike({
          visitorHash: params.visitorHash,
          country: sanitizeCountry(params.country),
        });
      }
      return store.getTotals(params.visitorHash);
    },

    async getOwnerDashboard(
      email: string | null | undefined,
      nowMs = Date.now(),
    ): Promise<{ authorized: false } | ({ authorized: true } & OwnerDashboardData)> {
      if (!email || email.toLowerCase() !== OWNER_EMAIL) {
        return { authorized: false };
      }

      const days: string[] = [];
      for (let offset = 29; offset >= 0; offset -= 1) {
        days.push(currentUtcDay(nowMs - offset * 86_400_000));
      }
      const startDay = days[0]!;

      const [totals, rows, likes] = await Promise.all([
        store.getTotals("__owner__"),
        store.listViewsSince(startDay),
        store.listRecentLikes(25),
      ]);

      const dayMap = new Map<string, number>(days.map((d) => [d, 0]));
      const pageMap = new Map<string, number>();
      const refMap = new Map<string, number>();
      const countryMap = new Map<string, number>();

      for (const r of rows) {
        if (dayMap.has(r.day)) dayMap.set(r.day, (dayMap.get(r.day) ?? 0) + 1);
        pageMap.set(r.path, (pageMap.get(r.path) ?? 0) + 1);
        if (r.referrer_host) refMap.set(r.referrer_host, (refMap.get(r.referrer_host) ?? 0) + 1);
        if (r.country) countryMap.set(r.country, (countryMap.get(r.country) ?? 0) + 1);
      }

      const sortDesc = <K extends string>(m: Map<K, number>) =>
        [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

      return {
        authorized: true,
        totalViews: totals.views,
        totalLikes: totals.likes,
        dailyViews: days.map((day) => ({ day, views: dayMap.get(day) ?? 0 })),
        topPages: sortDesc(pageMap).map(([path, count]) => ({ path, count })),
        topReferrers: sortDesc(refMap).map(([host, count]) => ({ host, count })),
        countries: sortDesc(countryMap).map(([country, count]) => ({ country, count })),
        recentLikes: likes.map((l) => ({
          id: l.id,
          country: l.country,
          createdAt: l.created_at,
        })),
      };
    },
  };
}

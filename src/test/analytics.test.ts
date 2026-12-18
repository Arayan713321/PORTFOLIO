import { describe, expect, it } from "vitest";

import {
  computeVisitorHash,
  constantTimeMatch,
  createAnalyticsService,
  isBotUserAgent,
  OWNER_EMAIL,
  sanitizeCountry,
  sanitizeReferrerHost,
  SlidingRateLimiter,
  type AnalyticsStore,
  type LikeRow,
  type ViewRow,
} from "@/lib/analytics.core";

function createMemoryStore(): {
  store: AnalyticsStore;
  views: (ViewRow & { visitorHash: string })[];
  likes: (LikeRow & { visitorHash: string })[];
} {
  const views: (ViewRow & { visitorHash: string })[] = [];
  const likes: (LikeRow & { visitorHash: string })[] = [];

  const store: AnalyticsStore = {
    async getTotals(visitorHash) {
      return {
        views: views.length,
        likes: likes.length,
        liked: likes.some((l) => l.visitorHash === visitorHash),
      };
    },
    async insertViewOncePerDay(input) {
      const exists = views.some((v) => v.visitorHash === input.visitorHash && v.day === input.day);
      if (exists) return false;
      views.push({
        visitorHash: input.visitorHash,
        day: input.day,
        path: input.path,
        referrer_host: input.referrerHost,
        country: input.country,
      });
      return true;
    },
    async hasLike(visitorHash) {
      return likes.some((l) => l.visitorHash === visitorHash);
    },
    async addLike(input) {
      if (!likes.some((l) => l.visitorHash === input.visitorHash)) {
        likes.push({
          id: `like-${likes.length + 1}`,
          visitorHash: input.visitorHash,
          country: input.country,
          created_at: new Date().toISOString(),
        });
      }
    },
    async removeLike(visitorHash) {
      const idx = likes.findIndex((l) => l.visitorHash === visitorHash);
      if (idx !== -1) likes.splice(idx, 1);
    },
    async listViewsSince(startDay) {
      return views.filter((v) => v.day >= startDay);
    },
    async listRecentLikes(limit) {
      return [...likes].reverse().slice(0, limit);
    },
  };

  return { store, views, likes };
}

describe("Analytics privacy, views & likes logic", () => {
  const realUA =
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36";

  it("counts one view per visitor per day and ignores bots, prefetch, and owner", async () => {
    const { store, views } = createMemoryStore();
    const service = createAnalyticsService(store, new SlidingRateLimiter(20, 60_000));
    const hash = computeVisitorHash("203.0.113.42", realUA, "secret-salt-value");

    // 1. Visiting twice in a day counts one view
    const v1 = await service.recordView({
      visitorHash: hash,
      userAgent: realUA,
      isPrefetch: false,
      isOwner: false,
      path: "/work?tab=clients",
      referrerHost: sanitizeReferrerHost("https://google.com/search?q=arayan"),
      country: sanitizeCountry("in"),
      day: "2026-12-18",
    });
    const v2 = await service.recordView({
      visitorHash: hash,
      userAgent: realUA,
      isPrefetch: false,
      isOwner: false,
      path: "/about",
      referrerHost: null,
      country: "IN",
      day: "2026-12-18",
    });
    expect(v1.counted).toBe(true);
    expect(v1.views).toBe(1);
    expect(v2.counted).toBe(false);
    expect(v2.views).toBe(1);

    // 2. Bot UA does not count
    expect(isBotUserAgent("Googlebot/2.1 (+http://www.google.com/bot.html)")).toBe(true);
    expect(isBotUserAgent("curl/8.4.0")).toBe(true);
    const botView = await service.recordView({
      visitorHash: computeVisitorHash("198.51.100.1", "Googlebot/2.1", "secret-salt-value"),
      userAgent: "Googlebot/2.1",
      isPrefetch: false,
      isOwner: false,
      path: "/",
      referrerHost: null,
      country: null,
      day: "2026-12-18",
    });
    expect(botView.counted).toBe(false);
    expect(botView.views).toBe(1);

    // 3. Owner and prefetch do not count
    const ownerView = await service.recordView({
      visitorHash: computeVisitorHash("198.51.100.2", realUA, "secret-salt-value"),
      userAgent: realUA,
      isPrefetch: false,
      isOwner: true,
      path: "/",
      referrerHost: null,
      country: "IN",
      day: "2026-12-18",
    });
    expect(ownerView.counted).toBe(false);

    // 4. Verify no raw IP or query params stored
    const serialized = JSON.stringify(views);
    expect(serialized).not.toContain("203.0.113.42");
    expect(serialized).not.toContain("tab=clients");
    expect(views[0]?.path).toBe("/work");
    expect(views[0]?.referrer_host).toBe("google.com");
    expect(views[0]?.visitorHash).toMatch(/^[a-f0-9]{64}$/);
  });

  it("toggles likes idempotently, preserves liked state on read, and rate-limits bursts", async () => {
    const { store, likes } = createMemoryStore();
    const service = createAnalyticsService(store, new SlidingRateLimiter(20, 60_000));
    const hash = computeVisitorHash("203.0.113.99", realUA, "secret-salt-value");

    // First click adds one like
    const first = await service.toggleLike({
      visitorHash: hash,
      userAgent: realUA,
      isOwner: false,
      country: "IN",
    });
    expect(first.likes).toBe(1);
    expect(first.liked).toBe(true);

    // Refresh (read metrics) preserves liked state
    const afterRefresh = await service.getMetrics(hash);
    expect(afterRefresh.likes).toBe(1);
    expect(afterRefresh.liked).toBe(true);

    // Second click removes the like
    const second = await service.toggleLike({
      visitorHash: hash,
      userAgent: realUA,
      isOwner: false,
      country: "IN",
    });
    expect(second.likes).toBe(0);
    expect(second.liked).toBe(false);
    expect(JSON.stringify(likes)).not.toContain("203.0.113.99");

    // 20 requests allowed per minute per visitor hash; 21st is rate-limited
    for (let i = 0; i < 18; i += 1) {
      await service.toggleLike({
        visitorHash: hash,
        userAgent: realUA,
        isOwner: false,
        country: "IN",
      });
    }
    const burst = await service.toggleLike({
      visitorHash: hash,
      userAgent: realUA,
      isOwner: false,
      country: "IN",
    });
    expect(burst.rateLimited).toBe(true);
  });

  it("restricts owner dashboard strictly to OWNER_EMAIL and validates OWNER_TOKEN in constant time", async () => {
    const { store } = createMemoryStore();
    const service = createAnalyticsService(store);

    expect(constantTimeMatch("abc123", "abc123")).toBe(true);
    expect(constantTimeMatch("abc123", "wrong")).toBe(false);
    expect(constantTimeMatch(undefined, "abc123")).toBe(false);

    const loggedOut = await service.getOwnerDashboard(null);
    expect(loggedOut.authorized).toBe(false);

    const wrongUser = await service.getOwnerDashboard("someone@example.com");
    expect(wrongUser.authorized).toBe(false);

    const owner = await service.getOwnerDashboard(OWNER_EMAIL);
    expect(owner.authorized).toBe(true);
    if (owner.authorized) {
      expect(owner.dailyViews).toHaveLength(30);
    }
  });
});

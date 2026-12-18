import { createServerFn } from "@tanstack/react-start";
import {
  deleteCookie,
  getCookie,
  getRequestHeader,
  getRequestHost,
  getRequestIP,
  setCookie,
  setResponseStatus,
} from "@tanstack/react-start/server";
import { z } from "zod";

import {
  computeVisitorHash,
  constantTimeMatch,
  isPrefetchRequest,
  OWNER_EMAIL,
  sanitizeCountry,
  sanitizePath,
  sanitizeReferrerHost,
  type OwnerDashboardData,
  type PublicMetrics,
} from "./analytics.core";

const OWNER_IGNORE_COOKIE = "aks_owner_ignore";
const OWNER_AUTH_COOKIE = "aks_owner_jwt";

const viewInputSchema = z.object({
  path: z.string().min(1).max(200),
  referrer: z.string().max(500).optional(),
  ignoreOwner: z.boolean().optional(),
});

const likeInputSchema = z.object({
  ignoreOwner: z.boolean().optional(),
});

const ownerAccessSchema = z.object({
  token: z.string().max(256).optional(),
  accessToken: z.string().max(4096).optional(),
});

function getRequestContext() {
  const salt = process.env["VISITOR_SALT"];
  if (!salt) return null;

  const ip = getRequestIP({ xForwardedFor: true }) || getRequestHeader("x-real-ip") || "0.0.0.0";
  const ua = getRequestHeader("user-agent") || "";
  const host = getRequestHost();
  const country = sanitizeCountry(
    getRequestHeader("x-vercel-ip-country") || getRequestHeader("cf-ipcountry"),
  );
  const prefetch = isPrefetchRequest({
    purpose: getRequestHeader("purpose"),
    secPurpose: getRequestHeader("sec-purpose"),
    xPurpose: getRequestHeader("x-purpose"),
    xMoz: getRequestHeader("x-moz"),
  });
  const ownerCookie = getCookie(OWNER_IGNORE_COOKIE) === "1";
  const visitorHash = computeVisitorHash(ip, ua, salt);

  return { visitorHash, ua, host, country, prefetch, ownerCookie };
}

export const getPublicMetrics = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ ok: true; data: PublicMetrics } | { ok: false }> => {
    try {
      const ctx = getRequestContext();
      const { getAnalyticsService } = await import("./analytics.store");
      const service = getAnalyticsService();
      if (!ctx || !service) return { ok: false };
      const data = await service.getMetrics(ctx.visitorHash);
      return { ok: true, data };
    } catch {
      return { ok: false };
    }
  },
);

export const trackPageView = createServerFn({ method: "POST" })
  .inputValidator((d) => viewInputSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: true; data: PublicMetrics } | { ok: false }> => {
    try {
      const ctx = getRequestContext();
      const { getAnalyticsService } = await import("./analytics.store");
      const service = getAnalyticsService();
      if (!ctx || !service) return { ok: false };

      const result = await service.recordView({
        visitorHash: ctx.visitorHash,
        userAgent: ctx.ua,
        isPrefetch: ctx.prefetch,
        isOwner: ctx.ownerCookie || Boolean(data.ignoreOwner),
        path: sanitizePath(data.path),
        referrerHost: sanitizeReferrerHost(data.referrer, ctx.host),
        country: ctx.country,
      });
      return {
        ok: true,
        data: { views: result.views, likes: result.likes, liked: result.liked },
      };
    } catch {
      return { ok: false };
    }
  });

export const togglePortfolioLike = createServerFn({ method: "POST" })
  .inputValidator((d) => likeInputSchema.parse(d))
  .handler(
    async ({
      data,
    }): Promise<{ ok: true; data: PublicMetrics; rateLimited?: boolean } | { ok: false }> => {
      try {
        const ctx = getRequestContext();
        const { getAnalyticsService } = await import("./analytics.store");
        const service = getAnalyticsService();
        if (!ctx || !service) return { ok: false };

        const result = await service.toggleLike({
          visitorHash: ctx.visitorHash,
          userAgent: ctx.ua,
          isOwner: ctx.ownerCookie || Boolean(data.ignoreOwner),
          country: ctx.country,
        });
        return {
          ok: true,
          data: { views: result.views, likes: result.likes, liked: result.liked },
          ...(result.rateLimited ? { rateLimited: true } : {}),
        };
      } catch {
        return { ok: false };
      }
    },
  );

export type OwnerGateResult =
  | { status: "not_found" }
  | { status: "needs_login"; markOwner: boolean }
  | { status: "authorized"; markOwner: boolean; data: OwnerDashboardData };

export const resolveOwnerAccess = createServerFn({ method: "POST" })
  .inputValidator((d) => ownerAccessSchema.parse(d))
  .handler(async ({ data }): Promise<OwnerGateResult> => {
    try {
      const envToken = process.env["OWNER_TOKEN"];
      const tokenValid = constantTimeMatch(data.token, envToken);
      const tokenCandidate = data.accessToken || getCookie(OWNER_AUTH_COOKIE);

      const { getAnalyticsService, verifySupabaseOwnerEmail } = await import("./analytics.store");
      const email = await verifySupabaseOwnerEmail(tokenCandidate);

      // If logged in as a non-owner account, always hide /owner with 404.
      if (email && email.toLowerCase() !== OWNER_EMAIL) {
        deleteCookie(OWNER_AUTH_COOKIE, { path: "/" });
        setResponseStatus(404);
        return { status: "not_found" };
      }

      if (tokenValid) {
        setCookie(OWNER_IGNORE_COOKIE, "1", {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env["NODE_ENV"] === "production",
          path: "/",
          maxAge: 60 * 60 * 24 * 365,
        });
      }

      if (email && email.toLowerCase() === OWNER_EMAIL) {
        if (data.accessToken) {
          setCookie(OWNER_AUTH_COOKIE, data.accessToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env["NODE_ENV"] === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
          });
        }
        const service = getAnalyticsService();
        if (!service) {
          setResponseStatus(404);
          return { status: "not_found" };
        }
        const dash = await service.getOwnerDashboard(email);
        if (!dash.authorized) {
          setResponseStatus(404);
          return { status: "not_found" };
        }
        const { authorized: _auth, ...dataOnly } = dash;
        void _auth;
        return { status: "authorized", markOwner: true, data: dataOnly };
      }

      if (tokenCandidate && !email) {
        deleteCookie(OWNER_AUTH_COOKIE, { path: "/" });
      }

      if (tokenValid) {
        return { status: "needs_login", markOwner: true };
      }

      setResponseStatus(404);
      return { status: "not_found" };
    } catch {
      setResponseStatus(404);
      return { status: "not_found" };
    }
  });

export const clearOwnerSession = createServerFn({ method: "POST" }).handler(async () => {
  deleteCookie(OWNER_AUTH_COOKIE, { path: "/" });
  return { ok: true as const };
});

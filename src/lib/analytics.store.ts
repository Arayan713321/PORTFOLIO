import { getSupabaseServiceClient } from "@/integrations/supabase/client.server";
import {
  createAnalyticsService,
  SlidingRateLimiter,
  type AnalyticsStore,
  type LikeRow,
  type ViewRow,
} from "./analytics.core";

const sharedLimiter = new SlidingRateLimiter(20, 60_000);

function makeSupabaseStore(): AnalyticsStore | null {
  const client = getSupabaseServiceClient();
  if (!client) return null;

  return {
    async getTotals(visitorHash) {
      const [viewsRes, likesRes, likedRes] = await Promise.all([
        client.from("site_views").select("id", { count: "exact", head: true }),
        client.from("site_likes").select("id", { count: "exact", head: true }),
        visitorHash === "__owner__"
          ? Promise.resolve({ count: 0, error: null })
          : client
              .from("site_likes")
              .select("id", { count: "exact", head: true })
              .eq("visitor_hash", visitorHash),
      ]);

      if (viewsRes.error) throw viewsRes.error;
      if (likesRes.error) throw likesRes.error;
      if (likedRes.error) throw likedRes.error;

      return {
        views: viewsRes.count ?? 0,
        likes: likesRes.count ?? 0,
        liked: (likedRes.count ?? 0) > 0,
      };
    },

    async insertViewOncePerDay(input) {
      const { data, error } = await client
        .from("site_views")
        .upsert(
          {
            visitor_hash: input.visitorHash,
            day: input.day,
            path: input.path,
            referrer_host: input.referrerHost,
            country: input.country,
          },
          { onConflict: "visitor_hash,day", ignoreDuplicates: true },
        )
        .select("id");

      if (error) throw error;
      return (data?.length ?? 0) > 0;
    },

    async hasLike(visitorHash) {
      const { count, error } = await client
        .from("site_likes")
        .select("id", { count: "exact", head: true })
        .eq("visitor_hash", visitorHash);
      if (error) throw error;
      return (count ?? 0) > 0;
    },

    async addLike(input) {
      const { error } = await client.from("site_likes").upsert(
        {
          visitor_hash: input.visitorHash,
          country: input.country,
        },
        { onConflict: "visitor_hash", ignoreDuplicates: true },
      );
      if (error) throw error;
    },

    async removeLike(visitorHash) {
      const { error } = await client.from("site_likes").delete().eq("visitor_hash", visitorHash);
      if (error) throw error;
    },

    async listViewsSince(startDay) {
      const { data, error } = await client
        .from("site_views")
        .select("day,path,referrer_host,country")
        .gte("day", startDay)
        .order("day", { ascending: true })
        .limit(10000);
      if (error) throw error;
      return (data ?? []) as ViewRow[];
    },

    async listRecentLikes(limit) {
      const { data, error } = await client
        .from("site_likes")
        .select("id,country,created_at")
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return (data ?? []) as LikeRow[];
    },
  };
}

export function getAnalyticsService() {
  const store = makeSupabaseStore();
  if (!store) return null;
  return createAnalyticsService(store, sharedLimiter);
}

export async function verifySupabaseOwnerEmail(
  accessToken: string | null | undefined,
): Promise<string | null> {
  if (!accessToken) return null;
  const client = getSupabaseServiceClient();
  if (!client) return null;
  const { data, error } = await client.auth.getUser(accessToken);
  if (error || !data.user?.email) return null;
  return data.user.email;
}

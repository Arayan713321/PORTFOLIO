import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

const RATE_WINDOW_MS = 60_000;
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const recentSubmissions: number[] = [];

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    // Silent discard if honeypot field is filled by automated spam bots
    if (data.website && data.website.trim().length > 0) {
      return { ok: true as const };
    }

    // Basic in-memory burst protection
    const now = Date.now();
    while (recentSubmissions.length > 0 && now - recentSubmissions[0]! > RATE_WINDOW_MS) {
      recentSubmissions.shift();
    }
    if (recentSubmissions.length >= MAX_SUBMISSIONS_PER_WINDOW) {
      return { ok: false as const, reason: "rate_limited" as const };
    }
    recentSubmissions.push(now);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed", error);
      return { ok: false as const, reason: "storage_error" as const };
    }
    return { ok: true as const };
  });

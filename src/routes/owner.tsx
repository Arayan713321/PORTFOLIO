import { createFileRoute, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Eye, Heart, Lock, LogOut, ShieldAlert } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { btn } from "@/components/site/motion-bits";
import { getSupabaseBrowserAuthClient } from "@/integrations/supabase/client.browser";
import type { OwnerDashboardData } from "@/lib/analytics.core";
import { clearOwnerSession, resolveOwnerAccess } from "@/lib/analytics.functions";

const OWNER_IGNORE_KEY = "aks_owner_ignore";

export const Route = createFileRoute("/owner")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search["token"] === "string" ? search["token"] : undefined,
  }),
  loaderDeps: ({ search }) => ({ token: search.token }),
  loader: async ({ deps }) => {
    const res = await resolveOwnerAccess({
      data: { ...(deps.token ? { token: deps.token } : {}) },
    });
    if (res.status === "not_found") {
      throw notFound();
    }
    return res;
  },
  head: () => ({
    meta: [
      { title: "Owner Analytics | Arayan Kumar Shaw" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OwnerPage,
});

function OwnerPage() {
  const initial = Route.useLoaderData();
  const search = Route.useSearch();
  const verifyOwner = useServerFn(resolveOwnerAccess);
  const logoutServer = useServerFn(clearOwnerSession);

  const [status, setStatus] = useState<"needs_login" | "authorized">(
    initial.status === "authorized" ? "authorized" : "needs_login",
  );
  const [data, setData] = useState<OwnerDashboardData | null>(
    initial.status === "authorized" ? initial.data : null,
  );
  const [email, setEmail] = useState("arayan713321@gmail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Mark owner browser flag locally so owner's own visits and likes are excluded.
  useEffect(() => {
    if (initial.markOwner) {
      try {
        localStorage.setItem(OWNER_IGNORE_KEY, "1");
      } catch {
        /* storage unavailable */
      }
    }
  }, [initial.markOwner]);

  // If browser already has a Supabase Auth session, verify it server-side automatically.
  useEffect(() => {
    if (status === "authorized") return;
    const sb = getSupabaseBrowserAuthClient();
    if (!sb) return;
    void sb.auth.getSession().then(async ({ data: sessionData }) => {
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) return;
      const res = await verifyOwner({
        data: {
          ...(search.token ? { token: search.token } : {}),
          accessToken,
        },
      });
      if (res.status === "authorized") {
        setData(res.data);
        setStatus("authorized");
      } else if (res.status === "not_found") {
        await sb.auth.signOut();
        setError("This account is not authorised to view owner analytics.");
      }
    });
  }, [search.token, status, verifyOwner]);

  const onLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const sb = getSupabaseBrowserAuthClient();
    if (!sb) {
      setError("Supabase browser auth is not configured.");
      return;
    }
    setLoading(true);
    try {
      const { data: authData, error: signInErr } = await sb.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInErr || !authData.session?.access_token) {
        setError(signInErr?.message ?? "Sign in failed.");
        return;
      }
      const res = await verifyOwner({
        data: {
          ...(search.token ? { token: search.token } : {}),
          accessToken: authData.session.access_token,
        },
      });
      if (res.status === "authorized") {
        setData(res.data);
        setStatus("authorized");
        setPassword("");
      } else {
        await sb.auth.signOut();
        setError("Access denied. Only Arayan's owner account is permitted.");
      }
    } finally {
      setLoading(false);
    }
  };

  const onSignOut = async () => {
    const sb = getSupabaseBrowserAuthClient();
    if (sb) await sb.auth.signOut();
    await logoutServer();
    window.location.href = "/";
  };

  if (status === "needs_login") {
    return (
      <section className="shell flex min-h-[75vh] items-center justify-center py-32">
        <div className="w-full max-w-md rounded-3xl border border-border bg-card/40 p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-lime text-ink">
              <Lock aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="label-mono text-highlight">Owner gate</p>
              <h1 className="font-display text-3xl">Sign in</h1>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Your browser has been marked so your own visits and likes are excluded from public
            counts. Sign in with your Supabase owner account to view analytics.
          </p>

          <form onSubmit={onLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="owner-email" className="label-mono block text-muted-foreground">
                Email
              </label>
              <input
                id="owner-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-base outline-none focus:border-highlight"
              />
            </div>
            <div>
              <label htmlFor="owner-password" className="label-mono block text-muted-foreground">
                Password
              </label>
              <input
                id="owner-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-base outline-none focus:border-highlight"
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className={`${btn.primary} w-full justify-center`}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  if (!data) return null;
  const maxDay = Math.max(1, ...data.dailyViews.map((d) => d.views));

  return (
    <section className="shell pb-20 pt-36 sm:pt-44">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="label-mono text-highlight">Private owner analytics</p>
          <h1 className="font-display mt-2 text-5xl sm:text-7xl">Portfolio metrics</h1>
        </div>
        <button type="button" onClick={onSignOut} className={btn.outline}>
          <LogOut aria-hidden="true" className="size-4" /> Sign out
        </button>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-gold/60 bg-gold/10 p-4 text-sm">
        <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold" />
        <p>
          <strong>Privacy & honesty note:</strong> Likes and views are anonymous. The site cannot
          tell <em>who</em> liked unless a visitor identifies themselves, so you only see timestamps
          and rough country codes (when provided by the host), never names, emails, or raw IPs.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-border p-6">
          <p className="label-mono flex items-center gap-2 text-muted-foreground">
            <Eye aria-hidden="true" className="size-4 text-highlight" /> Total unique daily views
          </p>
          <p className="font-display mt-3 text-6xl tabular-nums">
            {data.totalViews.toLocaleString()}
          </p>
        </div>
        <div className="rounded-3xl border border-border p-6">
          <p className="label-mono flex items-center gap-2 text-muted-foreground">
            <Heart aria-hidden="true" className="size-4 text-highlight" /> Total active likes
          </p>
          <p className="font-display mt-3 text-6xl tabular-nums">
            {data.totalLikes.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-border p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl">Views per day (last 30 days)</h2>
          <span className="label-mono text-muted-foreground">UTC day</span>
        </div>
        <div
          role="img"
          aria-label="Bar chart of views per day over the last 30 days"
          className="mt-6 flex h-44 items-end gap-1.5"
        >
          {data.dailyViews.map((d) => {
            const pct = Math.max(4, Math.round((d.views / maxDay) * 100));
            return (
              <div
                key={d.day}
                title={`${d.day}: ${d.views} view${d.views === 1 ? "" : "s"}`}
                className="flex h-full flex-1 flex-col justify-end"
              >
                <div
                  className="w-full rounded-t bg-lime/80 transition-opacity hover:opacity-100"
                  style={{
                    height: `${d.views === 0 ? 4 : pct}%`,
                    opacity: d.views === 0 ? 0.2 : 0.9,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-border p-6">
          <h2 className="font-display text-2xl">Top pages</h2>
          <ul className="mt-4 divide-y divide-border text-sm">
            {data.topPages.length === 0 ? (
              <li className="py-3 text-muted-foreground">No views recorded yet.</li>
            ) : (
              data.topPages.map((p) => (
                <li key={p.path} className="flex justify-between gap-3 py-2.5">
                  <span className="truncate font-mono">{p.path}</span>
                  <span className="tabular-nums text-muted-foreground">{p.count}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="rounded-3xl border border-border p-6">
          <h2 className="font-display text-2xl">Top referrers</h2>
          <ul className="mt-4 divide-y divide-border text-sm">
            {data.topReferrers.length === 0 ? (
              <li className="py-3 text-muted-foreground">No external referrers yet.</li>
            ) : (
              data.topReferrers.map((r) => (
                <li key={r.host} className="flex justify-between gap-3 py-2.5">
                  <span className="truncate font-mono">{r.host}</span>
                  <span className="tabular-nums text-muted-foreground">{r.count}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="rounded-3xl border border-border p-6">
          <h2 className="font-display text-2xl">Countries</h2>
          <ul className="mt-4 divide-y divide-border text-sm">
            {data.countries.length === 0 ? (
              <li className="py-3 text-muted-foreground">No country headers recorded yet.</li>
            ) : (
              data.countries.map((c) => (
                <li key={c.country} className="flex justify-between gap-3 py-2.5">
                  <span className="font-mono">{c.country}</span>
                  <span className="tabular-nums text-muted-foreground">{c.count}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-border p-6">
        <h2 className="font-display text-2xl">Recent likes</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="label-mono border-b border-border text-muted-foreground">
                <th className="py-2.5 pr-4">Timestamp</th>
                <th className="py-2.5">Country</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.recentLikes.length === 0 ? (
                <tr>
                  <td colSpan={2} className="py-4 text-muted-foreground">
                    No likes recorded yet.
                  </td>
                </tr>
              ) : (
                data.recentLikes.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2.5 pr-4 font-mono">
                      {new Date(l.createdAt).toLocaleString()}
                    </td>
                    <td className="py-2.5 font-mono">{l.country ?? "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

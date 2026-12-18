CREATE TABLE IF NOT EXISTS public.site_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_hash text NOT NULL,
  day date NOT NULL DEFAULT CURRENT_DATE,
  path text NOT NULL,
  referrer_host text,
  country text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS site_views_visitor_day_uidx ON public.site_views (visitor_hash, day);
CREATE INDEX IF NOT EXISTS site_views_day_idx ON public.site_views (day DESC);
CREATE INDEX IF NOT EXISTS site_views_path_idx ON public.site_views (path);
REVOKE ALL ON public.site_views FROM anon, authenticated;
GRANT ALL ON public.site_views TO service_role;
ALTER TABLE public.site_views ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.site_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_hash text NOT NULL UNIQUE,
  country text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS site_likes_created_at_idx ON public.site_likes (created_at DESC);
REVOKE ALL ON public.site_likes FROM anon, authenticated;
GRANT ALL ON public.site_likes TO service_role;
ALTER TABLE public.site_likes ENABLE ROW LEVEL SECURITY;

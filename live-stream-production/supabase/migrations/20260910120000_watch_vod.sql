-- Minimal authoritative Watch (VOD) data model and private media storage.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.watch_media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('video', 'artwork')),
  storage_bucket text NOT NULL CHECK (storage_bucket IN ('watch-video', 'watch-artwork')),
  object_path text NOT NULL,
  original_filename text NOT NULL,
  mime_type text NOT NULL,
  size_bytes bigint NOT NULL CHECK (size_bytes > 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'ready')),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (storage_bucket, object_path)
);

CREATE TABLE IF NOT EXISTS public.watch_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'Featured Performances',
  duration_seconds integer CHECK (duration_seconds IS NULL OR duration_seconds >= 0),
  video_asset_id uuid REFERENCES public.watch_media_assets(id) ON DELETE RESTRICT,
  artwork_asset_id uuid REFERENCES public.watch_media_assets(id) ON DELETE SET NULL,
  publication_state text NOT NULL DEFAULT 'draft'
    CHECK (publication_state IN ('draft', 'published', 'unpublished')),
  visibility text NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('public', 'member', 'private')),
  is_featured boolean NOT NULL DEFAULT false,
  created_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT watch_videos_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT watch_videos_title_not_blank CHECK (char_length(trim(title)) > 0),
  CONSTRAINT watch_videos_publish_requires_asset CHECK (
    publication_state <> 'published' OR video_asset_id IS NOT NULL
  )
);

CREATE TABLE IF NOT EXISTS public.watch_progress (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  video_id uuid NOT NULL REFERENCES public.watch_videos(id) ON DELETE CASCADE,
  position_seconds integer NOT NULL DEFAULT 0 CHECK (position_seconds >= 0),
  duration_seconds integer NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  completed boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (user_id, video_id)
);

CREATE TABLE IF NOT EXISTS public.watch_library_saves (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  video_id uuid NOT NULL REFERENCES public.watch_videos(id) ON DELETE CASCADE,
  saved_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (user_id, video_id)
);

CREATE INDEX IF NOT EXISTS watch_videos_publication_idx
  ON public.watch_videos (publication_state, visibility, published_at DESC);
CREATE INDEX IF NOT EXISTS watch_videos_category_idx
  ON public.watch_videos (category, published_at DESC);
CREATE INDEX IF NOT EXISTS watch_progress_recent_idx
  ON public.watch_progress (user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS watch_library_recent_idx
  ON public.watch_library_saves (user_id, saved_at DESC);

CREATE OR REPLACE FUNCTION public.set_watch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS watch_videos_set_updated_at ON public.watch_videos;
CREATE TRIGGER watch_videos_set_updated_at
  BEFORE UPDATE ON public.watch_videos
  FOR EACH ROW EXECUTE FUNCTION public.set_watch_updated_at();

DROP TRIGGER IF EXISTS watch_progress_set_updated_at ON public.watch_progress;
CREATE TRIGGER watch_progress_set_updated_at
  BEFORE UPDATE ON public.watch_progress
  FOR EACH ROW EXECUTE FUNCTION public.set_watch_updated_at();

ALTER TABLE public.watch_media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.watch_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.watch_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.watch_library_saves ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS watch_videos_public_read ON public.watch_videos;
CREATE POLICY watch_videos_public_read
  ON public.watch_videos
  FOR SELECT
  TO anon, authenticated
  USING (
    publication_state = 'published'
    AND visibility = 'public'
    AND published_at IS NOT NULL
    AND published_at <= timezone('utc', now())
  );

DROP POLICY IF EXISTS watch_progress_read_own ON public.watch_progress;
CREATE POLICY watch_progress_read_own
  ON public.watch_progress FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS watch_progress_insert_own ON public.watch_progress;
CREATE POLICY watch_progress_insert_own
  ON public.watch_progress FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS watch_progress_update_own ON public.watch_progress;
CREATE POLICY watch_progress_update_own
  ON public.watch_progress FOR UPDATE TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS watch_library_read_own ON public.watch_library_saves;
CREATE POLICY watch_library_read_own
  ON public.watch_library_saves FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS watch_library_insert_own ON public.watch_library_saves;
CREATE POLICY watch_library_insert_own
  ON public.watch_library_saves FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS watch_library_delete_own ON public.watch_library_saves;
CREATE POLICY watch_library_delete_own
  ON public.watch_library_saves FOR DELETE TO authenticated
  USING (user_id = auth.uid());

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'watch-video',
  'watch-video',
  false,
  5368709120,
  ARRAY['video/mp4', 'video/webm', 'video/quicktime', 'application/vnd.apple.mpegurl', 'application/x-mpegURL']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'watch-artwork',
  'watch-artwork',
  false,
  20971520,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

COMMENT ON TABLE public.watch_videos IS 'Authoritative creator-managed Watch video catalog.';
COMMENT ON TABLE public.watch_media_assets IS 'Private Supabase Storage objects used by Watch videos.';
COMMENT ON TABLE public.watch_progress IS 'Per-user durable VOD playback position.';
COMMENT ON TABLE public.watch_library_saves IS 'Per-user durable Watch library saves.';

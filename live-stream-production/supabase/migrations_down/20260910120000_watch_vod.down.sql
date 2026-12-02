DROP POLICY IF EXISTS watch_library_delete_own ON public.watch_library_saves;
DROP POLICY IF EXISTS watch_library_insert_own ON public.watch_library_saves;
DROP POLICY IF EXISTS watch_library_read_own ON public.watch_library_saves;
DROP POLICY IF EXISTS watch_progress_update_own ON public.watch_progress;
DROP POLICY IF EXISTS watch_progress_insert_own ON public.watch_progress;
DROP POLICY IF EXISTS watch_progress_read_own ON public.watch_progress;
DROP POLICY IF EXISTS watch_videos_public_read ON public.watch_videos;

DROP TABLE IF EXISTS public.watch_library_saves;
DROP TABLE IF EXISTS public.watch_progress;
DROP TABLE IF EXISTS public.watch_videos;
DROP TABLE IF EXISTS public.watch_media_assets;
DROP FUNCTION IF EXISTS public.set_watch_updated_at();

DELETE FROM storage.objects WHERE bucket_id IN ('watch-video', 'watch-artwork');
DELETE FROM storage.buckets WHERE id IN ('watch-video', 'watch-artwork');

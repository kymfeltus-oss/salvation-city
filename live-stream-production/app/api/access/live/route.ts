import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import type { LivePublishMode } from "@/lib/access";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { createServerSupabaseClient } from "@/lib/supabase/ssr-server";
import { resolveAttendeeUiPhase } from "@/lib/live/attendee-ui-phase";
import { loadOwnerStreamState } from "@/lib/owner/load-owner-state";
import { resolveRestreamHlsUrl } from "@/lib/owner/restream-playback";
import { readEncoderConfigFromStreamPresets } from "@/lib/owner/resolve-show-encoder-config";

function normalizePublishMode(raw: unknown): LivePublishMode {
  if (
    raw === "external_hls" ||
    raw === "rtmp_encoder" ||
    raw === "browser_camera"
  ) {
    return raw;
  }
  return "none";
}

function buildStreamFlags(streamRow: Awaited<ReturnType<typeof loadOwnerStreamState>>["row"]) {
  const streamIsLive = streamRow?.is_live === true;
  const publishMode = normalizePublishMode(streamRow?.publish_mode);

  // Resolve the attendee HLS URL from the row we already loaded (no extra query).
  // Informational only — the /live player sources playback from /api/stream/manifest;
  // this keeps the field truthful so it stops derailing debugging tools.
  const encoder = readEncoderConfigFromStreamPresets(streamRow?.audio_master_presets);
  const playbackUrl = streamIsLive && publishMode !== "browser_camera"
    ? resolveRestreamHlsUrl({
        showSetupHlsUrl: encoder.hlsPlaybackUrl,
        primary_playback_url: streamRow?.primary_playback_url,
        playback_url: streamRow?.playback_url,
      }) ?? ""
    : "";

  return {
    streamIsLive,
    attendeeUiPhase: resolveAttendeeUiPhase(streamRow),
    publishMode,
    publisherChannel: streamRow?.publisher_channel ?? null,
    playbackUrl,
  };
}

function buildOpenAccessPayload(
  streamRow: Awaited<ReturnType<typeof loadOwnerStreamState>>["row"],
  user: User | null,
) {
  return {
    authenticated: Boolean(user),
    userId: user?.id ?? null,
    email: user?.email?.trim() || null,
    isGuest: !user || user.user_metadata?.is_guest === true,
    hasPaidPass: false,
    // This Fred Hammond event is intentionally public in the current product configuration.
    canViewStream: true,
    showStreamPaywall: false,
    showFullLockdown: false,
    ...buildStreamFlags(streamRow),
  };
}

export async function GET() {
  try {
    const { row: streamRow, error: streamError } = await loadOwnerStreamState(getSupabaseAdmin());

    if (streamError && !streamRow) {
      console.error("Live stream state load failed:", streamError);
      return NextResponse.json(
        { error: "Unable to evaluate live access." },
        { status: 500 },
      );
    }

    let user: User | null = null;
    try {
      const supabase = await createServerSupabaseClient();
      const auth = await supabase.auth.getUser();
      user = auth.data.user;
    } catch {
      // Anonymous public viewing remains available if identity lookup is unavailable.
    }

    return NextResponse.json(buildOpenAccessPayload(streamRow, user), {
      headers: { "Cache-Control": "private, no-store, max-age=0", Vary: "Cookie" },
    });
  } catch (error) {
    console.error("Live access evaluation failed:", error);
    return NextResponse.json(
      { error: "Unable to evaluate live access." },
      { status: 503, headers: { "Cache-Control": "private, no-store, max-age=0", Vary: "Cookie" } },
    );
  }
}

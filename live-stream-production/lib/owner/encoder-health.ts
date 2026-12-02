import { probeHlsManifest } from "@/lib/owner/hls-readiness";
import { loadShowSetupState } from "@/lib/owner/show-setup-state";

export type EncoderHealthStatus = "online" | "offline" | "unconfigured";

export type EncoderHealthReport = {
  ok: boolean;
  checkedAt: string;
  status: EncoderHealthStatus;
  label: string;
  hlsUrl: string | null;
  manifestReachable: boolean;
  detail: string | null;
};

export async function buildEncoderHealthReport(): Promise<EncoderHealthReport> {
  const checkedAt = new Date().toISOString();
  const showSetup = await loadShowSetupState();
  const hlsUrl = showSetup.attendeePlaybackHlsUrl.trim() || null;

  if (!hlsUrl) {
    return {
      ok: true,
      checkedAt,
      status: "unconfigured",
      label: "HLS PLAYBACK URL MISSING",
      hlsUrl: null,
      manifestReachable: false,
      detail: "Save an HLS playback URL (.m3u8). Encoder connectivity is not checked by this panel.",
    };
  }

  const probe = await probeHlsManifest(hlsUrl);
  const online = probe.manifestReachable;

  return {
    ok: true,
    checkedAt,
    status: online ? "online" : "offline",
    label: online ? "HLS PLAYBACK READY" : "HLS PLAYBACK NOT READY",
    hlsUrl,
    manifestReachable: online,
    detail: probe.detail ?? "The playlist lists playable media. This does not independently confirm OBS or encoder ingest state.",
  };
}

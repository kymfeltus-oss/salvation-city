"use client";

import { Suspense, useState, type CSSProperties } from "react";
import MobileArtboardTabHeader from "@/components/navigation/MobileArtboardTabHeader";
import HoldingRoomCountdownOverlay from "@/components/experience/holding-room/HoldingRoomCountdownOverlay";
import { HOLDING_ROOM_ART_NATIVE } from "@/lib/experience/holding-room-assets";
import type { AttendeeUiPhase } from "@/lib/live/attendee-ui-phase";
import type { EventCountdownConfig } from "@/lib/live/countdown-config";
import type { CountdownParts } from "@/lib/live/event-lobby";
import type { AttendeeProfileSnapshot } from "@/lib/profile/attendee-profile";
import { useLiveSeedWallet } from "@/lib/useLiveSeedWallet";
import {
  MOBILE_ARTBOARD_ART_FIT,
  MOBILE_ARTBOARD_TAB_SHELL,
  MOBILE_ARTBOARD_TAB_STAGE,
  mobileArtboardStageStyle,
} from "@/lib/responsive";

/** Band across countdown circles — reused for status messages (ended, connecting). */
const HOLDING_ROOM_STATUS_BAND: CSSProperties = {
  position: "absolute",
  left: "8%",
  top: "42.5%",
  width: "84%",
  height: "14%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

type ExperienceHoldingRoomPageClientProps = {
  initialCountdownConfig?: EventCountdownConfig;
  initialCountdown?: CountdownParts;
  initialProfile: AttendeeProfileSnapshot;
  attendeeUiPhase?: AttendeeUiPhase;
  showClock?: boolean;
  statusMessage?: string;
};

function ExperienceHoldingRoomPageContent({
  initialCountdownConfig,
  initialCountdown,
  initialProfile,
  attendeeUiPhase = "pre_show",
  showClock = true,
  statusMessage,
}: {
  initialCountdownConfig?: EventCountdownConfig;
  initialCountdown?: CountdownParts;
  initialProfile: AttendeeProfileSnapshot;
  attendeeUiPhase?: AttendeeUiPhase;
  showClock?: boolean;
  statusMessage?: string;
}) {
  const [profile, setProfile] = useState(initialProfile);
  const { balance: seedBalance, isLoading: seedBalanceLoading } = useLiveSeedWallet();

  return (
    <div className={`holding-room-page ${MOBILE_ARTBOARD_TAB_SHELL}`}>
      <div
        className={`holding-room-page__stage ${MOBILE_ARTBOARD_TAB_STAGE}`}
        style={mobileArtboardStageStyle({ native: HOLDING_ROOM_ART_NATIVE }) as CSSProperties}
      >
        <div className={`${MOBILE_ARTBOARD_ART_FIT} holding-room-page__art-fit`}>
          <div className="absolute inset-0 bg-zinc-950" aria-hidden="true" />
          <div className="absolute inset-x-8 top-[18%] z-10 text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Live event</p>
            <h1 className="mt-3 font-headline text-4xl uppercase tracking-[0.08em] text-white">Starting Soon</h1>
          </div>
          <div
            className="holding-room-seed-balance font-ui"
            aria-label={
              seedBalanceLoading
                ? "Loading seed balance"
                : `Seed balance ${seedBalance.toLocaleString("en-US")}`
            }
          >
            <span className="holding-room-seed-balance__label">Credits</span>
            <strong className="holding-room-seed-balance__value">
              {seedBalanceLoading ? "…" : seedBalance.toLocaleString("en-US")}
            </strong>
          </div>
          {showClock ? (
            <HoldingRoomCountdownOverlay
              initialCountdownConfig={initialCountdownConfig}
              initialCountdown={initialCountdown}
              attendeeUiPhase={attendeeUiPhase}
            />
          ) : statusMessage ? (
            <div
              className="holding-room-countdown"
              aria-live="polite"
              aria-label={statusMessage}
            >
              <div
                className="holding-room-countdown__starting-soon"
                style={HOLDING_ROOM_STATUS_BAND}
              >
                <p className="holding-room-countdown__starting-soon-text font-ui">{statusMessage}</p>
              </div>
            </div>
          ) : null}
          <MobileArtboardTabHeader profile={profile} onProfileChange={setProfile} />
        </div>
      </div>
    </div>
  );
}

export default function ExperienceHoldingRoomPageClient({
  initialCountdownConfig,
  initialCountdown,
  initialProfile,
  attendeeUiPhase,
  showClock,
  statusMessage,
}: ExperienceHoldingRoomPageClientProps) {
  return (
    <Suspense fallback={null}>
      <ExperienceHoldingRoomPageContent
        initialCountdownConfig={initialCountdownConfig}
        initialCountdown={initialCountdown}
        initialProfile={initialProfile}
        attendeeUiPhase={attendeeUiPhase}
        showClock={showClock}
        statusMessage={statusMessage}
      />
    </Suspense>
  );
}

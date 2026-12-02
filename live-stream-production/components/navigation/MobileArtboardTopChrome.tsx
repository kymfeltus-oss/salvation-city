"use client";

import type { CSSProperties } from "react";
import ProfileOrbEditor from "@/components/profile/ProfileOrbEditor";
import {
  MOBILE_ARTBOARD_TAB_CHROME,
  type MobileArtboardChromeRect,
} from "@/lib/navigation/mobile-artboard-chrome";
import type { AttendeeProfileSnapshot } from "@/lib/profile/attendee-profile";

type MobileArtboardTopChromeProps = {
  profile: AttendeeProfileSnapshot;
  onProfileChange: (profile: AttendeeProfileSnapshot) => void;
  actionsSlot?: MobileArtboardChromeRect;
  profileOrbSize?: number;
};

function slotStyle(slot: MobileArtboardChromeRect): CSSProperties {
  return {
    left: slot.left,
    top: slot.top,
    width: slot.width,
    height: slot.height,
  };
}

/** Profile access aligned to the live holding-room artboard header. */
export default function MobileArtboardTopChrome({
  profile,
  onProfileChange,
  actionsSlot = MOBILE_ARTBOARD_TAB_CHROME.actions,
  profileOrbSize = MOBILE_ARTBOARD_TAB_CHROME.profileOrbSize,
}: MobileArtboardTopChromeProps) {
  return (
    <header
      className="mobile-artboard-top-chrome pointer-events-none"
      style={slotStyle(actionsSlot)}
      aria-label="Page header actions"
    >
      <div className="mobile-artboard-top-chrome__actions pointer-events-auto">
        <ProfileOrbEditor
          profile={profile}
          onProfileChange={onProfileChange}
          size={profileOrbSize}
        />
      </div>
    </header>
  );
}

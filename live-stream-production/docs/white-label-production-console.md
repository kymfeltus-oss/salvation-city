# White-label production console

The standalone production feature is available at `/studio`. It intentionally excludes the
attendee navigation, event-specific identity, and links to the larger owner suite.
It retains the existing production behavior:

- master Go Live and Stop Streaming controls
- broadcast, source, playback, and encoder health
- Restream destination and credential controls
- audio monitoring and preset recall
- program return
- graphics playback and emergency clear

## Access

`/studio` uses the same hardened owner API and `ADMIN_EMAILS` authorization as `/owner/cockpit`.
Unauthenticated users are sent to the neutral `/studio/login` screen instead of the branded
attendee/team gate.

## Branding

Set these values in the deployment environment and restart/rebuild the app:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_PRODUCTION_EVENT_ID` | Database partition shared by countdown, show setup, and graphics | `salvation-city` |
| `NEXT_PUBLIC_PRODUCTION_BRAND_NAME` | Customer or product name | `Salvation City` |
| `NEXT_PUBLIC_PRODUCTION_BRAND_MARK` | Short fallback mark when there is no logo | `SC` |
| `NEXT_PUBLIC_PRODUCTION_BRAND_DESCRIPTOR` | Small label below the mark | `CHURCH` |
| `NEXT_PUBLIC_PRODUCTION_CONSOLE_TITLE` | First half of the console heading | `PRODUCTION CONTROL` |
| `NEXT_PUBLIC_PRODUCTION_CONSOLE_SUBTITLE` | Second half of the console heading | `LIVE OPERATIONS` |
| `NEXT_PUBLIC_PRODUCTION_CONSOLE_TAGLINE` | Capability line under the heading | generic feature list |
| `NEXT_PUBLIC_PRODUCTION_LOGO_URL` | Root-relative asset or HTTPS logo URL | generic text mark |
| `NEXT_PUBLIC_PRODUCTION_ACCENT_COLOR` | Primary brand color (six-digit hex) | `#d4d4d8` |
| `NEXT_PUBLIC_PRODUCTION_SECONDARY_COLOR` | Secondary brand color (six-digit hex) | `#71717a` |

Use a unique, stable lowercase event id for each isolated customer deployment. The value accepts
letters, numbers, underscores, and hyphens. The Salvation City deployment defaults to
`salvation-city`; set a different value when deploying another organization.

## Deployment boundary

The white-label surface is a feature-only presentation layer over the current production services.
It does not duplicate or fork the control engine, so safety fixes to the existing broadcast APIs
apply to both `/owner/cockpit` and `/studio`.

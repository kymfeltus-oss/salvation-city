# Salvation City — Complete website source

This is the latest approved static website, including the updated Our Story bridge banner, the unchanged home page, 16 page views, My City and Giving. It is not the Next.js/Supabase production migration.

## Open locally
Extract the entire ZIP and open `index.html` in a browser. Keep the assets folder next to the HTML. For a local HTTP server, open PowerShell in this folder and run `python -m http.server 8000`, then open `http://localhost:8000`.

## Deploy
Deploy this folder as a static website (no build command required). For Vercel, use the Other framework preset and the folder containing `index.html` as the root.

## Source layout
- `index.html`: all page markup and navigation
- `assets/css/`: five original stylesheet blocks, in original cascade order
- `assets/js/config.js`: approved external service URL configuration
- `assets/js/main.js`: navigation, search, book library and existing interactions
- `assets/js/watch.js`: watch page interaction
- `assets/js/dashboard-giving.js`: local dashboard preferences, goal tracking and giving/QR interface
- `assets/js/live-platform.js`: secure link from the Watch page to the live experience
- `assets/images/`: 27 unique WebP assets, extracted without resizing or recompression
- `docs/`: supplied technical specification and asset manifest
- `live-stream-production/`: the separate Next.js live viewer and production platform supplied in the feature archive

## External dependencies and production status
Two original Pexels images (microphone and gamer) remain remote references because the exact files could not be retrieved. The QR image generator also uses an external service and requires internet access and a valid public HTTPS giving URL. The static website has no live payment processing or shared member database; member data and giving preferences remain on the device, and saving a preference makes no payment. The separate live platform still needs its provider setup before it can operate. Never put secret API keys in frontend code.

## Live platform integration
The live viewer, attendee experiences, and authenticated production console are supplied in `live-stream-production/` as a separate Next.js app. It is branded for Salvation City and uses an isolated `salvation-city` event partition by default. Missing source files from the archive have been restored from the matching project source, and `npm run build` now succeeds. Before deploying, create `.env.local` from `.env.example`, configure Supabase and an authorized `ADMIN_EMAILS` account, then run `npm ci` and `npm run dev` from that folder. Supabase and broadcast-provider setup are required before real-time and production features can operate.

Set `liveExperienceUrl` in `assets/js/config.js` to the deployed public HTTPS `/live` URL to make the Watch page's channel button open the platform. Leave it empty to retain the current pre-launch page. Keep `/studio` private to authorized production staff; never put service-role keys, admin secrets, or other credentials in this static site's config.

## Verification
The separated source was reconstructed to match the original HTML text exactly; all 27 image files were decoded and verified and all four JS files passed Node syntax checks. All 16 page views and local HTML asset references were confirmed. The static site was checked at 320, 375, and 390 CSS-pixel widths with no horizontal or mobile navigation-label overflow. The live platform production build succeeds; end-to-end streaming still requires provider and Supabase configuration.

# White Label Production Console

This deployment contains two app surfaces:

- `/live` — public live-stream viewer with operator graphics.
- `/studio` — authenticated production control. Unauthenticated visitors are sent to `/studio/login`.

The root route redirects to `/live`. Other attendee and owner pages are not included in the route tree.

## Local development

```powershell
npm run dev
```

Open `http://localhost:3000/live` for the viewer and `http://localhost:3000/studio` for production.

## Required authentication configuration

Set real values in `.env.local` for:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_EMAILS`
- `NEXT_PUBLIC_APP_URL`

Studio login is fail-closed: users must have a valid Supabase account and an email included in `ADMIN_EMAILS`. Development and end-to-end bypass flags should remain disabled outside automated testing.

## White-label configuration

Use the `NEXT_PUBLIC_PRODUCTION_*` values in `.env.local` to set the brand name, mark, optional logo, console copy, colors, and stable event ID. The included defaults use Salvation City branding and the `salvation-city` event ID.

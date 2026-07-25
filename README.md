# cerebrl

Landing page for cerebrl — a second brain for tacit company knowledge and
apprenticeship-style knowledge transfer.

## Structure

- `index.html` — the whole landing page (no build step, static + inline CSS/JS)
- `api/subscribe.js` — Vercel serverless function backing the email signup
  form. Validates the email and inserts it into a Supabase `signups` table
  via the REST API (no SDK — see note below).
- `supabase/schema.sql` — table, RLS policy, and grants for `signups`. Run
  once against a new Supabase project via the SQL editor or `psql`.

## Supabase setup

1. Run `supabase/schema.sql` against your project.
2. Set env vars (locally in `.env.local`, and in the Vercel project settings
   for deploys):
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY` (the publishable/anon key — RLS restricts it to
     insert-only on `signups`)

Note: `api/subscribe.js` calls the Supabase REST API directly with `fetch`
instead of `@supabase/supabase-js`, because that SDK eagerly initializes a
realtime client that requires a global `WebSocket`, which Node < 22 (Vercel's
default runtime) doesn't have.

## Local preview

Any static file server works, e.g.:

```
npx serve .
```

The `/api/subscribe` endpoint only runs under the Vercel dev server:

```
npx vercel dev
```

## Deploy

```
npx vercel        # preview deploy
npx vercel --prod # production deploy
```

Or connect the repo in the Vercel dashboard — no config needed, it's
auto-detected as a static project with a serverless `api/` function.

# cerebrl

Landing page for cerebrl — a second brain for tacit company knowledge and
apprenticeship-style knowledge transfer.

## Structure

- `index.html` — the whole landing page (no build step, static + inline CSS/JS)
- `api/subscribe.js` — Vercel serverless function backing the email signup
  form. Currently a stub: it validates the email and logs it, but does not
  persist it anywhere. Wire it up to Supabase, Airtable, Resend audiences,
  or similar before real launch.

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

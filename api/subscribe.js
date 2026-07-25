// Vercel serverless function: POST { email } -> 200
// Persists signups to Supabase (table: signups, see supabase/schema.sql)
// via the REST API directly (no SDK — avoids @supabase/supabase-js's
// realtime client, which requires a global WebSocket Node doesn't have
// before v22).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }

  const { email, company } = req.body || {};

  if (company) {
    // honeypot field was filled in by a bot — pretend success, drop silently
    res.status(200).json({ ok: true });
    return;
  }

  if (typeof email !== 'string' || !EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'invalid email' });
    return;
  }

  const resp = await fetch(`${process.env.SUPABASE_URL}/rest/v1/signups`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: process.env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ email }),
  });

  // 409 = unique_violation (already subscribed) — treat as success
  if (!resp.ok && resp.status !== 409) {
    console.error('[cerebrl] signup insert failed:', resp.status, await resp.text());
    res.status(500).json({ error: 'failed to save signup' });
    return;
  }

  res.status(200).json({ ok: true });
};

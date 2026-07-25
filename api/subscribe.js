// Vercel serverless function: POST { email } -> 200
// NOTE: this is a stub — it validates and logs the email but does not
// persist it anywhere yet (Vercel functions have no writable filesystem
// across invocations). Wire this up to a real store before launch, e.g.
// Supabase, Airtable, Resend audiences, or a Google Sheet via API.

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

  console.log('[cerebrl] new signup:', email);

  res.status(200).json({ ok: true });
};

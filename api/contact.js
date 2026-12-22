// Contact form handler. Posts the enquiry to contact@brandnexus.com via Resend.
//
// Environment variables required in the Vercel project:
//   RESEND_API_KEY         from https://resend.com/api-keys
//   TURNSTILE_SECRET_KEY   from the Cloudflare Turnstile widget
//
// Sends from send.brandnexus.com, a subdomain, so the apex SPF that Google
// Workspace relies on is never touched.
//
// Three spam layers, cheapest first:
//   1. content   - almost all of this spam exists to place a link
//   2. timing    - bots post the instant the page exists
//   3. Turnstile - the actual human check, invisible for most real visitors

const TO = 'contact@brandnexus.com';
const FROM = 'Brand Nexus AI <website@send.brandnexus.com>';

const TURNSTILE_VERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

// a human filling four fields cannot beat this
const MIN_ELAPSED_MS = 3000;

// urls, bbcode, anchor tags, and the bare-domain form spammers fall back to
const LINKISH = [
  /https?:\/\//i,
  /\bwww\./i,
  /<\s*a[\s>]/i,
  /\[url[=\]]/i,
  /\[link[=\]]/i,
  /\b[a-z0-9-]+\.(?:com|net|org|ru|cn|info|biz|top|xyz|shop|online|site|club|icu)\b/i
];

function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
}

// the goal field is free text and may legitimately run to several lines, so it
// keeps its newlines. everything else is collapsed.
function cleanMultiline(v, max) {
  return String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max);
}

function looksLikeLinkSpam(text) {
  return LINKISH.some(re => re.test(text));
}

async function verifyTurnstile(token, ip) {
  const body = new URLSearchParams();
  body.append('secret', process.env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);

  const r = await fetch(TURNSTILE_VERIFY, { method: 'POST', body });
  if (!r.ok) return { ok: false, why: 'siteverify http ' + r.status };
  const j = await r.json();
  return { ok: j.success === true, why: (j['error-codes'] || []).join(',') || 'rejected' };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // bots fill hidden fields. accept silently so they do not learn anything.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 200);
  const goal = cleanMultiline(body.goal, 4000);
  const help = clean(body.help, 80);

  if (!name || !email || !goal) {
    return res.status(400).json({ error: 'Your question, name and email are required.' });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: 'That email address does not look right.' });
  }

  // --- layer 1: content -----------------------------------------------------
  // a real buyer describing what they want to accomplish does not paste a URL.
  // answered honestly rather than silently, because the one legitimate person
  // who does paste their own company link needs to know why it bounced.
  if (looksLikeLinkSpam(goal) || looksLikeLinkSpam(name) || looksLikeLinkSpam(company)) {
    console.warn('rejected: link content', { company: company, email: email });
    return res.status(400).json({
      error: 'Please send this without any web links in it and we will get it.'
    });
  }

  // --- layer 2: timing ------------------------------------------------------
  const elapsed = Number(body.elapsed);
  if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < MIN_ELAPSED_MS) {
    console.warn('rejected: too fast', { elapsed: elapsed, email: email });
    return res.status(400).json({ error: 'That did not send. Please try again.' });
  }

  // --- layer 3: Turnstile ---------------------------------------------------
  // fail closed. a missing secret is a misconfiguration, and letting everything
  // through while it is missing is the exact state we are trying to leave.
  if (!process.env.TURNSTILE_SECRET_KEY) {
    console.error('TURNSTILE_SECRET_KEY is not set');
    return res.status(500).json({ error: 'Contact is not configured yet. Please try again shortly.' });
  }

  const token = clean(body['cf-turnstile-response'], 4096);
  if (!token) {
    return res.status(400).json({ error: 'The human check did not complete. Please reload and try again.' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  try {
    const v = await verifyTurnstile(token, ip);
    if (!v.ok) {
      console.warn('rejected: turnstile', v.why);
      return res.status(400).json({ error: 'The human check did not pass. Please reload and try again.' });
    }
  } catch (err) {
    console.error('turnstile verify threw', err);
    return res.status(502).json({ error: 'That did not send. Please try again shortly.' });
  }

  // --- send -----------------------------------------------------------------
  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return res.status(500).json({ error: 'Contact is not configured yet. Please email us directly.' });
  }

  const text = [
    'New enquiry from brandnexus.com',
    '',
    'Name:    ' + name,
    'Company: ' + (company || '(not given)'),
    'Help:    ' + (help || '(not given)'),
    'Email:   ' + email,
    '',
    'What are you deciding?',
    goal || '(left blank)',
    '',
    'Received: ' + new Date().toISOString()
  ].join('\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: 'Website enquiry: ' + (company || name),
        text: text
      })
    });

    if (!r.ok) {
      const detail = await r.text();
      console.error('Resend rejected the send', r.status, detail);
      return res.status(502).json({ error: 'That did not send. Please try again shortly.' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact handler failed', err);
    return res.status(500).json({ error: 'That did not send. Please try again shortly.' });
  }
}

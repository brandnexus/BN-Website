// Latest videos from the Brand Nexus YouTube channel, for the Resources page.
// Reads the channel's public feed, so a new upload appears within the hour
// with no rebuild. If YouTube is unreachable the page keeps its built-in list.

// The channel feed, then the same uploads as a playlist feed if the first is down.
const FEEDS = [
  'https://www.youtube.com/feeds/videos.xml?channel_id=UCUuAI4QJriGFrEpm1UbCYtA',
  'https://www.youtube.com/feeds/videos.xml?playlist_id=UUUuAI4QJriGFrEpm1UbCYtA'
];
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; brandnexus.com video list)', Accept: 'application/atom+xml, application/xml;q=0.9' };

async function readFeed() {
  const why = [];
  for (const u of FEEDS) {
    try {
      const r = await fetch(u, { headers: HEADERS });
      if (r.ok) return r.text();
      why.push(r.status);
    } catch (err) { why.push(err.message); }
  }
  throw new Error('feed failed: ' + why.join(', '));
}

// Topics are matched from each video's title and description.
const TOPICS = [
  ['Marketing', /\bmarketing|marketer|brand|campaign|content\b/i],
  ['Sales', /\bsales\b|\bselling\b|pipeline|prospect/i],
  ['Service', /\bservice\b|support|customer care|contact cent/i],
  ['AI tools', /chatgpt|gemini|claude|copilot|\bgpt|cowork|\bagents?\b/i]
];

const unxml = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const pick = (s, re) => { const m = s.match(re); return m ? unxml(m[1].trim()) : ''; };

export default async function handler(req, res) {
  try {
    const xml = await readFeed();
    const videos = xml.split('<entry>').slice(1).map(e => {
      const t = pick(e, /<title>([\s\S]*?)<\/title>/);
      const id = pick(e, /<yt:videoId>([\s\S]*?)<\/yt:videoId>/);
      const about = pick(e, /<media:description>([\s\S]*?)<\/media:description>/);
      const tags = TOPICS.filter(([, re]) => re.test(t + ' ' + about)).map(([n]) => n);
      return { t, url: 'https://www.youtube.com/watch?v=' + id, date: pick(e, /<published>([\s\S]*?)<\/published>/), in: tags };
    }).filter(v => v.t && !v.url.endsWith('='));
    if (!videos.length) throw new Error('feed empty');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ videos });
  } catch (err) {
    console.error('videos feed failed', err);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'feed unavailable' });
  }
}

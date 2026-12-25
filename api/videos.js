// Videos for the Resources page, from the Brand Nexus YouTube channel.
// Needs YOUTUBE_API_KEY in Vercel. Shows only the long-form series that
// started December 15, 2026: Shorts (3 minutes or less) and older uploads stay
// off the site. A new upload appears within the hour, with no rebuild.
// If anything fails, the page keeps its built-in list.

const UPLOADS = 'UUUuAI4QJriGFrEpm1UbCYtA';
const SINCE = '2026-12-15T00:00:00Z';
const MIN_SECONDS = 181;
const API = 'https://www.googleapis.com/youtube/v3/';

// Topics are matched from each video's title and description.
const TOPICS = [
  ['Marketing', /\bmarketing|marketer|brand|campaign|content\b/i],
  ['Sales', /\bsales\b|\bselling\b|pipeline|prospect/i],
  ['Service', /\bservice\b|support|customer care|contact cent/i],
  ['AI tools', /chatgpt|gemini|claude|copilot|\bgpt|cowork|\bagents?\b/i]
];

const seconds = iso => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso || ''); return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0; };
const clock = s => (s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0');

async function get(path, key) {
  const r = await fetch(API + path + '&key=' + encodeURIComponent(key));
  if (!r.ok) throw new Error('youtube api http ' + r.status);
  return r.json();
}

// The first full sentences of the description, up to about 200 characters.
const intro = d => { const first = (d || '').split('\n').map(l => l.trim()).find(l => l && !/https?:|^#/.test(l)) || ''; let out = ''; for (const s of first.match(/[^.!?]+[.!?]+/g) || []) { if ((out + s).length > 200) break; out += s; } return out.trim(); };

export default async function handler(req, res) {
  const key = process.env.YOUTUBE_API_KEY;
  try {
    if (!key) throw new Error('YOUTUBE_API_KEY is not set');
    const list = await get('playlistItems?part=snippet&maxResults=50&playlistId=' + UPLOADS, key);
    const recent = (list.items || []).map(i => i.snippet).filter(s => s && s.resourceId && s.publishedAt >= SINCE);
    if (!recent.length) throw new Error('no videos since ' + SINCE);
    const ids = recent.map(s => s.resourceId.videoId);
    const details = await get('videos?part=contentDetails,status&id=' + ids.join(','), key);
    const meta = Object.fromEntries((details.items || []).map(v => [v.id, v]));
    const videos = recent.filter(s => {
      const v = meta[s.resourceId.videoId];
      return v && v.status && v.status.privacyStatus === 'public' && seconds(v.contentDetails.duration) >= MIN_SECONDS;
    }).map(s => ({
      t: s.title,
      url: 'https://www.youtube.com/watch?v=' + s.resourceId.videoId,
      date: s.publishedAt,
      about: intro(s.description),
      len: clock(seconds(meta[s.resourceId.videoId].contentDetails.duration)),
      in: TOPICS.filter(([, re]) => re.test(s.title + ' ' + (s.description || ''))).map(([n]) => n)
    })).sort((a, b) => b.date.localeCompare(a.date));
    if (!videos.length) throw new Error('no long-form videos since ' + SINCE);
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ videos });
  } catch (err) {
    console.error('videos failed', err.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'videos unavailable' });
  }
}

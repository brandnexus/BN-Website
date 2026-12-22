// Video thumbnails for Resources, served from our own address so that a
// visitor's browser contacts YouTube only after pressing play.

export default async function handler(req, res) {
  const id = String((req.query && req.query.id) || '');
  if (!/^[\w-]{11}$/.test(id)) return res.status(400).json({ error: 'bad id' });
  for (const size of ['maxresdefault', 'hqdefault']) {
    try {
      const r = await fetch('https://i.ytimg.com/vi/' + id + '/' + size + '.jpg');
      if (!r.ok) continue;
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(Buffer.from(await r.arrayBuffer()));
    } catch (err) { console.error('thumb failed', size, err.message); }
  }
  res.setHeader('Cache-Control', 'no-store');
  return res.status(404).json({ error: 'no thumbnail' });
}

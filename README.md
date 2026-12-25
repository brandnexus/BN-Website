# brandnexus.com

Astro static site with two serverless handlers. Vercel builds on push.

```
src/pages/        one file per page: /, /what-we-do, /how-we-work, /case-studies, /resources, /talk-to-us, /privacy
src/data.js       offers, stages, case studies, fallback videos (change words here)
src/layouts/      shared header, footer, menu, global styles
public/           terraces drawings, logo, OG image, robots.txt, sitemap.xml
api/contact.js    form handler: honeypot, timing, Turnstile (fails closed), Resend
api/videos.js     long-form videos for Resources, cached one hour
api/thumb.js      video thumbnails served from our own address
vercel.json       framework astro, output dist, security headers
```

`api/` must stay at the repo root. Vercel serves it as functions next to the Astro build.

Local: `npm install`, then `npm run dev`. The two handlers only run on Vercel.

Environment variables (Production and Preview): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and `YOUTUBE_API_KEY` for Resources.
Resend sends from `send.brandnexus.com`. Never add a second SPF record to the apex.

The terraces graphic is drawn by `python3 scripts/terraces.py` into `src/terraces.js`.
Photographs in `public/photos` are AI-generated (August 2026) and shown muted: `saturate(.4) contrast(1.12)`.

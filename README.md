# MFDaus portfolio

Static e-portfolio for **Muhammad Firdaus** (MFDaus): Malaysian IT student, CIMB ASEAN Scholar, aspiring back-end developer. Built for recruiters. Stack is Astro, static HTML, no backend.

Design: life as a race. Asphalt, lane chalk and one orange racing line that weaves behind and in front of a layered hero (blurred back plate, giant name, rostrum cutout with contact shadow and rim light) and keeps drawing as you scroll (GSAP ScrollTrigger + DrawSVG). B.L.A.S.T is the lead case study with a lane diagram that follows the runner. The timeline is a pinned horizontal run of checkpoints on the line, and the speech quote ends on a finish/start-line scene.

Image layers for the hero are baked, not filtered in the browser:

```bash
node scripts/make-assets.mjs    # hero plate, aura, rim, small cutout
node scripts/make-textures.mjs  # dry-brush mask and film grain tiles
```

## Run locally

```bash
npm install
npm run dev
```

Dev server: `http://127.0.0.1:4521`

```bash
npm run build
npm run preview
```

Output is `dist/` — copy that folder behind Nginx or Caddy.

## Edit content

All copy lives in [`src/content.ts`](src/content.ts). Change names, dates, stacks, placeholders, contact, and `site.url` there. Templates should not invent facts.

Set `cvPdfReady: true` after you add `public/cv/Muhammad-Firdaus-CV.pdf`. BLAST photos go in `public/blast/` (`belt.jpg`, `idrive.jpg`, `track.jpg`) — wire the paths in `src/pages/index.astro` when the files exist.

Do not add Tailor-Ease, phone numbers, WhatsApp, or referees.

## Deploy on a VPS

Point DNS (Cloudflare) at the box. Serve `dist/`.

### Docker + Caddy

```bash
docker build -t mfdaus-portfolio .
docker run --rm -p 80:80 mfdaus-portfolio
```

### Nginx (static files)

```bash
npm run build
rsync -a dist/ /var/www/mfdaus/
```

Use `deploy/nginx.conf` as a starting point. TLS can sit on Cloudflare or on the host.

### Caddy on the host

```
mfdaus.dev {
	root * /var/www/mfdaus
	file_server
	encode gzip
}
```

## Lighthouse

Target 90+ on Performance and Accessibility. Keep photos compressed, keep motion behind `prefers-reduced-motion`, and do not load extra analytics scripts.

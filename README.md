# MFDaus portfolio

Static e-portfolio for **Muhammad Firdaus** (MFDaus): Malaysian IT student, CIMB ASEAN Scholar, aspiring back-end developer. Built for recruiters. Stack is Astro, static HTML, no backend.

Design: the page is a sprint lane — asphalt grain, chalk lane marks, and a single orange racing line that draws on load then scrubs with scroll (GSAP ScrollTrigger). B.L.A.S.T is a pinned top-down track story on desktop and a swipeable beat sequence on mobile.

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

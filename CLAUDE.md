# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # http://127.0.0.1:4521
npm run build     # static output to dist/
npm run preview   # serve dist/ (pass `-- --port N` to avoid clashing with dev)
npm run check     # astro check (types); CI runs this before building
node scripts/make-assets.mjs    # re-bake hero plate, aura, rim, 480px cutout (needs sharp)
node scripts/make-textures.mjs  # re-bake dry-brush mask and grain tiles in public/tex
```

There is no test suite. Verify by building and looking at the page at 1440 and 390 wide, with and without `prefers-reduced-motion`.

## Architecture

One static Astro 5 page (`src/pages/index.astro`) plus a printable `/cv` page. No backend. Three files carry almost everything:

- `src/content.ts` is the only place facts live (copy, dates, awards, timeline, contact). Templates read from it; do not hard-code facts in markup. Some copy has a mobile variant (`hero.statementShort`) or is derived from other data (`story.lapIntro` says "Five checkpoints", which must match `timeline.length`). Items with `placeholder: true` are hidden in production and only shown in `astro dev` (`showNotes` in `index.astro`), so check layout in a built preview, not just dev.
- `src/styles/global.css` is one file, in section order: hero, figures, B.L.A.S.T, work, checkpoints, finish, awards, contact, then one `@media (max-width: 899px)` block for phones, then a `prefers-reduced-motion: reduce` block at the end. Mobile is a separate composition, not a scaled desktop, so a section change usually needs edits in both the base rules and the media block.
- `src/scripts/motion.ts` is the only script (imported from `Base.astro`). It builds everything with GSAP + ScrollTrigger + DrawSVG + SplitText inside `gsap.matchMedia()`.

### How the pieces depend on each other

- **Racing line.** `TrackLine.astro` stores normalised points (`pts` / `ptsM` for mobile) as data attributes. `buildLines()` in `motion.ts` turns them into smooth paths sized to the parent section on every ScrollTrigger `refreshInit`, so the line stays continuous between sections. The Checkpoints line is built separately from the real positions of `.cp-anchor` elements and uses a precomputed arc-length table (`sampleCurve`); do not go back to `getPointAtLength` there, it was the biggest boot cost.
- **Boot.** Work is split into steps with a yield between each so no task blocks the main thread. Hidden-until-revealed states (`data-hide`, `data-reveal`) are set only when JS runs and motion is allowed, with a CSS fallback that reveals them after 4.5s.
- **Reduced motion.** `stillMode()` builds no pins or reveals. The Finish stage, Checkpoints (native horizontal swipe with scroll-snap) and the B.L.A.S.T lane must stay fully readable in that mode; check it after touching them.
- **Pins.** Checkpoints and Finish are pinned. On phones each checkpoint is exactly 100vw and the pin uses `snap` with `inertia: false`; with inertia on, a jump scrolls to the wrong checkpoint. Finish type is sized from its container (`cqi`), not the viewport, so the longest line always fits.
- **Hero images are baked** by `scripts/make-assets.mjs`, not filtered in the browser. Do not replace them with CSS blur or glow. The `.rig img` rule sets `max-width: none` because the global `img { max-width: 100% }` otherwise squashes the aura.
- **Sideways input.** Wheel `deltaX` and horizontal touch swipes over the pinned Checkpoints run are forwarded to `window.scrollBy` in `initCheckpoints()`, so they advance the run like vertical scroll. Keep those listeners passive (non-passive wheel/touch listeners made scrolling janky) and rely on `touch-action: pan-y` / `overscroll-behavior-x` instead. The run's lazy photos are fetched and decoded ahead of the pin, because decoding them mid-scroll dropped frames.
- **Headings.** Titles that slide in animate `opacity` only. `autoAlpha` sets `visibility: hidden`, which hides headings from assistive tech and triggers heading-order failures.
- **SplitText** uses `aria: "none"` on spans, so no `aria-label` lands on non-landmark elements.

## Content rules

Contact is email, LinkedIn and GitHub only. Never add IC or matric numbers, phone or WhatsApp, referees, or Tailor-Ease. Do not invent facts, photos, or stacks.

## Deploy

Pushing to `main` deploys via `.github/workflows/deploy.yml`: `npm ci`, `npm run check`, `npm run build`, then rsync of `dist/` to the VPS, then a curl smoke test of `https://mfdaus.dev`. The deploy key lives in the `DEPLOY_SSH_KEY` repo secret and is restricted on the server to `rrsync /var/www/mfdaus.dev`, so it cannot run a shell.

The VPS is shared with unrelated projects. nginx on the host serves `mfdaus.dev` from `/var/www/mfdaus.dev` via `/etc/nginx/sites-available/mfdaus.dev`; the Let's Encrypt certificate is renewed by certbot. Do not edit other sites' configs, containers or certificates, and run `nginx -t` before any reload. Cloudflare proxies the domain (SSL mode Full strict), and the server's nginx file only accepts requests from Cloudflare ranges. That check uses the `$from_cloudflare` variable defined in another site's `/etc/nginx/conf.d/portfolio-cloudflare-geo.conf`, so `nginx -t` fails for this site if that file is removed.

`deploy/` (Caddyfile, nginx.conf) and the Dockerfile are alternative setups, not what production runs.

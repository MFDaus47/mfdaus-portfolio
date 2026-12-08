/**
 * Bakes the dry-brush mask and the film grain into small tiles.
 *   node scripts/make-textures.mjs
 *
 * Doing this at build time keeps the browser from running feTurbulence on the
 * main thread every time a masked heading is painted.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

await mkdir("public/tex", { recursive: true });

const paint = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480">
<filter id="p" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency=".012 .5" numOctaves="3" seed="7" stitchTiles="stitch"/>
<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -8 6.5"/>
</filter>
<rect width="480" height="480" filter="url(#p)"/>
</svg>`;

const grit = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">
<filter id="n">
<feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>
<feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.5 -.6"/>
</filter>
<rect width="220" height="220" filter="url(#n)"/>
</svg>`;

await sharp(Buffer.from(paint)).webp({ lossless: true, effort: 6 }).toFile("public/tex/paint.webp");
await sharp(Buffer.from(grit)).webp({ quality: 50, alphaQuality: 75, effort: 6 }).toFile("public/tex/grit.webp");
console.log("tex/paint.webp, tex/grit.webp");

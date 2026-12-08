/**
 * Bakes the hero image layers so the browser never has to blur or glow anything.
 *   node scripts/make-assets.mjs
 *
 * hero-plate-*.webp   blurred, darkened, orange-graded back plate (convocation-speech)
 * rostrum-aura.webp   large diffuse drop shadow + soft orange edge glow (sits behind the cutout)
 * rostrum-rim.webp    thin orange rim light on the lit edges (sits in front of the cutout)
 * rostrum-cutout-480  smaller cutout for phones
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const out = "public/photos";
await mkdir(out, { recursive: true });

/* ---------- back plate ---------- */
const src = `${out}/convocation-speech-1600.jpg`;

async function plate(width, file, quality) {
  const base = sharp(src).resize({ width }).blur(width / 100); // ~16px at 1600
  const buf = await base.toBuffer();
  const { width: w, height: h } = await sharp(buf).metadata();

  // duotone: asphalt shadows -> burnt orange highlights
  const lum = [0.299, 0.587, 0.114];
  const k = [1.0, 0.46, 0.2];
  const duo = await sharp(buf)
    .removeAlpha()
    .recomb(k.map((c) => lum.map((l) => l * c)))
    .linear(1, 0)
    .modulate({ brightness: 1 })
    .ensureAlpha(0.78)
    .toBuffer();

  // keep a little of the real colour underneath, darkened
  const under = await sharp(buf).modulate({ brightness: 0.78, saturation: 0.6 }).toBuffer();

  await sharp(under)
    .composite([{ input: duo, blend: "over" }])
    .webp({ quality, effort: 6 })
    .toFile(`${out}/${file}`);
  console.log(file, w, h);
}
await plate(1280, "hero-plate-1280.webp", 58);
await plate(720, "hero-plate-720.webp", 58);

/* ---------- cutout derived layers ---------- */
const cutout = `${out}/rostrum-cutout.webp`;
const meta = await sharp(cutout).metadata();
const W = meta.width;
const H = meta.height;
const alpha = await sharp(cutout).ensureAlpha().extractChannel("alpha").raw().toBuffer();

// place a 1-channel buffer onto a bigger canvas at (dx, dy)
function place(buf, w, h, PW, PH, dx, dy) {
  const o = Buffer.alloc(PW * PH);
  for (let y = 0; y < h; y++) {
    const ty = y + dy;
    if (ty < 0 || ty >= PH) continue;
    for (let x = 0; x < w; x++) {
      const tx = x + dx;
      if (tx < 0 || tx >= PW) continue;
      o[ty * PW + tx] = buf[y * w + x];
    }
  }
  return o;
}
const ch1 = (buf, w, h) => sharp(buf, { raw: { width: w, height: h, channels: 1 } });
const tint = (maskRaw, w, h, rgb) =>
  sharp({ create: { width: w, height: h, channels: 3, background: rgb } })
    .joinChannel(maskRaw, { raw: { width: w, height: h, channels: 1 } })
    .png()
    .toBuffer();

const pad = 90;
const PW = W + pad * 2;
const PH = H + pad * 2;

const glowSrc = place(alpha, W, H, PW, PH, pad, pad);
const glowMask = await ch1(glowSrc, PW, PH).blur(16).linear(0.8, 0).extractChannel(0).raw().toBuffer();
const glow = await tint(glowMask, PW, PH, { r: 232, g: 96, b: 48 });

const shadowSrc = place(alpha, W, H, PW, PH, pad + 20, pad + 34);
const shadowMask = await ch1(shadowSrc, PW, PH).blur(26).linear(0.85, 0).extractChannel(0).raw().toBuffer();
const shadow = await tint(shadowMask, PW, PH, { r: 4, g: 3, b: 2 });

await sharp(shadow)
  .composite([{ input: glow, blend: "screen" }])
  .webp({ quality: 70, alphaQuality: 70, effort: 6 })
  .toFile(`${out}/rostrum-aura.webp`);
console.log("rostrum-aura.webp", PW, PH, "pad", pad);

// rim light: silhouette minus itself shifted right/down leaves the lit left/top edges
const shifted = place(alpha, W, H, W, H, 6, 4);
const rimRaw = Buffer.alloc(W * H);
for (let i = 0; i < rimRaw.length; i++) rimRaw[i] = Math.max(0, alpha[i] - shifted[i]);
const rimMask = await ch1(rimRaw, W, H).blur(1.1).linear(1.5, 0).extractChannel(0).raw().toBuffer();
const rim = await tint(rimMask, W, H, { r: 255, g: 122, b: 70 });
await sharp(rim).webp({ quality: 80, alphaQuality: 80, effort: 6 }).toFile(`${out}/rostrum-rim.webp`);
console.log("rostrum-rim.webp", W, H);

await sharp(cutout).resize({ width: 480 }).webp({ quality: 82, effort: 6 }).toFile(`${out}/rostrum-cutout-480.webp`);
console.log("rostrum-cutout-480.webp");

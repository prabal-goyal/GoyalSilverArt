// Draws the GS logo (same design as src/components/logo.tsx) into the image
// files that can't use the live component: favicon, Apple touch icon, the
// logo file referenced by structured data, a full lockup, and the 1200x630
// link-preview image. Run: node scripts/make-logo-assets.mjs
//
// Text is rendered with the system's Georgia (librsvg can't load web fonts),
// a close match for Source Serif 4 at these sizes.

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RUBY = "#8b1538";
const SILVER = "#a3a6ab";
const INK = "#1c1b19";
const MUTED = "#57534e";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Arial, sans-serif";

/**
 * The ring-and-initials mark as an SVG fragment, in a size x size box at
 * (x, y). Small renders (favicons) get a heavier ring so it doesn't vanish.
 */
function mark(x, y, size, ring = 1.4) {
  const s = size / 48;
  const glyphs = `font-family="${SERIF}" font-size="21" font-weight="400" letter-spacing="-1.2" text-anchor="middle"`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="24" cy="24" r="${24 - ring / 2 - 0.3}" fill="none" stroke="${INK}" stroke-width="${ring}"/>
    <text x="24.55" y="31.15" ${glyphs} fill="${SILVER}"><tspan fill-opacity="0">G</tspan>S</text>
    <text x="24" y="31" ${glyphs} fill="${INK}">GS</text>
  </g>`;
}

function svg(width, height, body, background = null) {
  const bg = background ? `<rect width="${width}" height="${height}" fill="${background}"/>` : "";
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${bg}${body}</svg>`
  );
}

async function png(buffer, file) {
  await sharp(buffer).png().toFile(join(ROOT, file));
  console.log("wrote", file);
}

// Favicon and touch icon: the mark alone on white (a dark ring would vanish
// on dark browser tabs if transparent).
await png(svg(512, 512, mark(16, 16, 480, 2.4), "#ffffff"), "src/app/icon.png");
await png(svg(180, 180, mark(14, 14, 152, 2), "#ffffff"), "src/app/apple-icon.png");
await png(svg(512, 512, mark(16, 16, 480), "#ffffff"), "public/logo-mark.png");

// Full lockup: mark + name in spaced capitals, on a transparent background.
const lockup = (x, y, scale) => `
  ${mark(x, y, 96 * scale)}
  <text x="${x + 120 * scale}" y="${y + 59 * scale}" font-family="${SERIF}" font-size="${30 * scale}" font-weight="400" letter-spacing="${6 * scale}" fill="${INK}">GOYAL SILVER ART</text>`;
await png(svg(560, 110, lockup(4, 7, 1)), "public/logo.png");

// Link preview (WhatsApp, social): lockup, headline, trust line, URL, photo.
const W = 1200;
const H = 630;
const photo = await sharp(join(ROOT, "public/images/showcase/hero-chain.webp"))
  .resize(500, H, { fit: "cover", position: "top" })
  .toBuffer();
const preview = svg(
  W,
  H,
  `<rect width="700" height="${H}" fill="#fbfaf8"/>
  ${lockup(64, 64, 0.95)}
  <text x="64" y="300" font-family="${SERIF}" font-size="54" font-weight="700" fill="${INK}">925 silver findings</text>
  <text x="64" y="366" font-family="${SERIF}" font-size="54" font-weight="700" fill="${INK}">and chains, wholesale</text>
  <text x="64" y="440" font-family="${SANS}" font-size="26" fill="${MUTED}">Manufacturer in Johari Bazar, Jaipur</text>
  <text x="64" y="480" font-family="${SANS}" font-size="26" fill="${MUTED}">B2B only · GST registered · Pan-India supply</text>
  <rect x="64" y="526" width="280" height="48" rx="10" fill="${RUBY}"/>
  <text x="204" y="557" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="600" fill="#fff">www.goyalsilverart.in</text>`,
  "#fbfaf8"
);
await sharp(preview)
  .composite([{ input: photo, left: 700, top: 0 }])
  .jpeg({ quality: 85 })
  .toFile(join(ROOT, "public/og-image.jpg"));
console.log("wrote public/og-image.jpg");

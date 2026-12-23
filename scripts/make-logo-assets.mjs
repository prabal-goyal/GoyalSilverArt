// Draws the logo (same design as src/components/logo.tsx) into the image files
// that can't use the live component: favicon, Apple touch icon, the logo file
// referenced by structured data, full lockups (the stacked one goes on the PDF
// catalogue cover), and the 1200x630 link-preview image.
// Run: node scripts/make-logo-assets.mjs
//
// The business name is rendered with the system's Georgia (librsvg can't load web fonts),
// a close match for Source Serif 4 at these sizes.

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

import {
  LOGO_A_PATH,
  LOGO_CENTER,
  LOGO_G_PATH,
  LOGO_GOLD,
  LOGO_LETTER_GAP,
  LOGO_MAROON,
  LOGO_S_PATH,
  LOGO_VIEW_BOX,
  logoRingRadius,
} from "../src/lib/logo-geometry.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RUBY = "#8b1538";
const INK = "#1c1b19";
const MUTED = "#57534e";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Arial, sans-serif";

/**
 * The mark as an SVG fragment, in a size x size box at (x, y). Small renders
 * (favicons) get a heavier ring so it doesn't vanish.
 */
function mark(x, y, size, ringWidth = 5) {
  const { x: boxX, y: boxY, size: boxSize } = LOGO_VIEW_BOX;
  const box = `x="${boxX}" y="${boxY}" width="${boxSize}" height="${boxSize}"`;
  const letters = `<path d="${LOGO_G_PATH}"/><path d="${LOGO_S_PATH}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${size / boxSize}) translate(${-boxX} ${-boxY})">
    <mask id="gap" maskUnits="userSpaceOnUse" ${box}>
      <rect ${box} fill="#fff"/>
      <g fill="#000" stroke="#000" stroke-width="${LOGO_LETTER_GAP}" stroke-linejoin="round">${letters}</g>
    </mask>
    <circle cx="${LOGO_CENTER}" cy="${LOGO_CENTER}" r="${logoRingRadius(ringWidth)}" fill="none" stroke="${LOGO_MAROON}" stroke-width="${ringWidth}"/>
    <path d="${LOGO_A_PATH}" fill="${LOGO_GOLD}" mask="url(#gap)"/>
    <g fill="${LOGO_MAROON}">${letters}</g>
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
await png(svg(512, 512, mark(16, 16, 480, 16), "#ffffff"), "src/app/icon.png");
await png(svg(180, 180, mark(14, 14, 152, 10), "#ffffff"), "src/app/apple-icon.png");
await png(svg(512, 512, mark(16, 16, 480), "#ffffff"), "public/logo-mark.png");

// Full lockup: mark + name in spaced capitals, on a transparent background.
const lockup = (x, y, scale) => `
  ${mark(x, y, 96 * scale, 8)}
  <text x="${x + 120 * scale}" y="${y + 59 * scale}" font-family="${SERIF}" font-size="${30 * scale}" font-weight="400" letter-spacing="${6 * scale}" fill="${INK}">GOYAL SILVER ART</text>`;
await png(svg(560, 110, lockup(4, 7, 1)), "public/logo.png");

// Stacked lockup: mark above the name. The JPEG is the general-purpose logo file.
const stacked = `${mark(300, 40, 600)}
  <text x="600" y="780" text-anchor="middle" font-family="${SERIF}" font-size="92" letter-spacing="16" fill="${INK}">GOYAL SILVER ART</text>`;
await png(svg(1200, 830, stacked), "public/logo-stacked.png");
await sharp(svg(1200, 1200, `<g transform="translate(0 185)">${stacked}</g>`, "#ffffff"))
  .jpeg({ quality: 92 })
  .toFile(join(ROOT, "public/logo.jpeg"));
console.log("wrote public/logo.jpeg");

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
  <text x="64" y="440" font-family="${SANS}" font-size="26" fill="${MUTED}">Supplier in Johari Bazar, Jaipur</text>
  <text x="64" y="480" font-family="${SANS}" font-size="26" fill="${MUTED}">Wholesale · GST registered · Pan-India supply</text>
  <rect x="64" y="526" width="280" height="48" rx="10" fill="${RUBY}"/>
  <text x="204" y="557" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="600" fill="#fff">www.goyalsilverart.in</text>`,
  "#fbfaf8"
);
await sharp(preview)
  .composite([{ input: photo, left: 700, top: 0 }])
  .jpeg({ quality: 85 })
  .toFile(join(ROOT, "public/og-image.jpg"));
console.log("wrote public/og-image.jpg");

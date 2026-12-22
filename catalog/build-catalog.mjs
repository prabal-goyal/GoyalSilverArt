// Builds the WhatsApp-shareable PDF catalogue.
//
// Inputs:
//   - src/lib/products.ts           item names, sizes, descriptions and order (same data as the website)
//   - catalog/photos.json           { productId: [filename, ...] } from images/sorted/<productId>/,
//                                   in page order: the first is the large photo, the next two thumbnails
//   - public/logo.jpeg
// Output:
//   - catalog/dist/Goyal-Silver-Art-Catalogue.pdf
//
// Photos are shown as taken (client asked for no background removal). Close-ups on the velvet
// ("-closeup-" in the filename) are turned and cropped around the product to fill their tile
// (scripts/lib/product-crop.mjs); other photos are fitted whole.
//
// Usage (from the repo root): node catalog/build-catalog.mjs

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

import { frameCloseup } from "../scripts/lib/product-crop.mjs";
import {
  CATEGORY_META,
  LARGER_SIZES_NOTE,
  hasLargerSizesOnOrder,
  productPurity,
  products,
} from "../src/lib/products.ts";
import { ganeshSvg, jharokhaArchSvg, butiBorderSvg } from "./ornaments.mjs";

const REPO_ROOT = resolve(import.meta.dirname, "..");
const SORTED_DIR = join(REPO_ROOT, "images/sorted");
const BUILD_DIR = join(REPO_ROOT, "catalog/build/site");
const DIST_DIR = join(REPO_ROOT, "catalog/dist");
const PDF_PATH = join(DIST_DIR, "Goyal-Silver-Art-Catalogue.pdf");

const CHROME_PATH =
  process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const BUSINESS = {
  contactName: "Vishnu Kumar Goyal",
  whatsappDisplay: "+91 94132 05506",
  callDisplay: "+91 90793 63736",
  email: "info@goyalsilverart.in",
  website: "www.goyalsilverart.in",
  addressLines: [
    "1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex,",
    "Johari Bazar, Jaipur-302003 (Raj.) India",
  ],
  gstin: "08ACOPG8093R1ZJ",
};

// Pixel sizes of the composed photo tiles. The hero is landscape to suit the
// A4 content width; extra shots are square thumbnails underneath.
const HERO_TILE = { width: 1700, height: 1250 };
// With no thumbnails underneath, the lone photo gets the extra height.
const SOLO_HERO_TILE = { width: 1700, height: 1650 };
const THUMB_TILE = { width: 900, height: 900 };
// Share of the tile the photo fills, as a print with rounded corners. Must leave room
// for the shadow margin (SHADOW_BLUR * 3 on each side) inside the tile.
const PHOTO_FILL = 0.88;
const PHOTO_CORNER_RADIUS = 28;
// Velvet texture compresses poorly; 75 keeps the PDF small enough to send on WhatsApp
// with no visible loss at print size.
const TILE_JPEG_QUALITY = 75;
// Titles longer than this drop to a smaller size so they stay on one line.
const LONG_TITLE_LENGTH = 22;
const TILE_COLOR = { r: 250, g: 234, b: 225 }; // blush peach, matches --tile in the CSS
const SHADOW_COLOR = { r: 150, g: 90, b: 80 };
const SHADOW_OPACITY = 0.3;
const SHADOW_BLUR = 14;
const SHADOW_OFFSET_Y = 12;
const LOGO_ALPHA_GAIN = 2;
const LOGO_ALPHA_FLOOR = 12;

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** @returns {Promise<Record<string, string[]>>} */
async function readPhotoSelection() {
  const selection = JSON.parse(await readFile(join(REPO_ROOT, "catalog/photos.json"), "utf8"));
  for (const [productId, files] of Object.entries(selection)) {
    if (!products.some((product) => product.id === productId)) {
      throw new Error(`photos.json has an id not in products.ts: ${productId}`);
    }
    for (const file of files) {
      const path = join(SORTED_DIR, productId, file);
      if (!existsSync(path)) throw new Error(`photos.json lists a missing photo: ${path}`);
    }
  }
  return selection;
}

/** The photo scaled to fill its share of the tile, with rounded corners as transparency. */
async function sizedPhoto(product, file, tile) {
  const source = join(SORTED_DIR, product.id, file);
  const box = { width: Math.round(tile.width * PHOTO_FILL), height: Math.round(tile.height * PHOTO_FILL) };
  const pipeline = file.includes("-closeup-")
    ? await frameCloseup(source, { isChain: product.category === "chains", aspect: box.width / box.height })
    : sharp(source).rotate();
  const { data: photo, info } = await pipeline
    .resize({ ...box, fit: "inside" })
    .png() // framed close-ups arrive as raw pixels, which the next step can't read back
    .toBuffer({ resolveWithObject: true });
  const corners = Buffer.from(
    `<svg width="${info.width.toString()}" height="${info.height.toString()}"><rect width="100%" height="100%" rx="${PHOTO_CORNER_RADIUS.toString()}" ry="${PHOTO_CORNER_RADIUS.toString()}"/></svg>`
  );
  return sharp(photo)
    .ensureAlpha()
    .composite([{ input: corners, blend: "dest-in" }])
    .png()
    .toBuffer({ resolveWithObject: true });
}

/** Places a photo on a blush tile with a soft drop shadow, so every image shares one look. */
async function composeTile(product, file, tile, outputPath) {
  const { data: photo, info } = await sizedPhoto(product, file, tile);

  const shadowAlpha = await sharp(photo)
    .extractChannel(3)
    .linear(SHADOW_OPACITY, 0)
    .raw()
    .toBuffer();
  const shadow = await sharp({
    create: { width: info.width, height: info.height, channels: 3, background: SHADOW_COLOR },
  })
    .joinChannel(shadowAlpha, { raw: { width: info.width, height: info.height, channels: 1 } })
    .png()
    .toBuffer();
  // Blur after padding so the shadow can spread past the product's bounding box.
  const pad = SHADOW_BLUR * 3;
  const blurredShadow = await sharp(shadow)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .blur(SHADOW_BLUR)
    .png()
    .toBuffer();

  const left = Math.round((tile.width - info.width) / 2);
  const top = Math.round((tile.height - info.height) / 2);
  await sharp({ create: { width: tile.width, height: tile.height, channels: 3, background: TILE_COLOR } })
    .composite([
      { input: blurredShadow, left: left - pad, top: top - pad + SHADOW_OFFSET_Y },
      { input: photo, left, top },
    ])
    .jpeg({ quality: TILE_JPEG_QUALITY })
    .toFile(outputPath);
}

async function prepareLogo() {
  // The supplied logo is dark line art on a large off-white canvas. Trim the canvas, then turn
  // lightness into transparency so it sits on the blush page without a visible white box
  // (Chrome drops CSS blend modes when printing to PDF, so this can't be done in CSS).
  const trimmed = await sharp(join(REPO_ROOT, "public/logo.jpeg"))
    .trim({ threshold: 20 })
    .extend({ top: 20, bottom: 20, left: 20, right: 20, background: "#ffffff" })
    .toBuffer();
  // The alpha maths is done by hand: sharp reorders chained ops (linear before negate), which
  // silently wiped out the logo's grey tagline and swoosh.
  const { data: rgb, info } = await sharp(trimmed).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixelCount = info.width * info.height;
  const rgba = Buffer.alloc(pixelCount * 4);
  for (let i = 0; i < pixelCount; i++) {
    const [r, g, b] = [rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]];
    const darkness = 255 - Math.round((r + g + b) / 3);
    // Stretch so strokes become fully opaque while the near-white canvas drops to 0.
    const alpha = Math.max(0, Math.min(255, darkness * LOGO_ALPHA_GAIN - LOGO_ALPHA_FLOOR));
    rgba.set([r, g, b, alpha], i * 4);
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(join(BUILD_DIR, "logo.png"));
}

function sizesLine(product) {
  const types = product.types
    ? `<li><span class="size">Types</span><span class="spec">${escapeHtml(product.types.join(", "))}</span></li>`
    : "";
  const chips = (product.variants ?? [])
    .map((variant) => {
      const spec = variant.spec ? `<span class="spec">${escapeHtml(variant.spec)}</span>` : "";
      return `<li><span class="size">${escapeHtml(variant.label)}</span>${spec}</li>`;
    })
    .join("");
  return types || chips ? `<ul class="sizes">${types}${chips}</ul>` : "";
}

function omMark() {
  return `<div class="om" aria-hidden="true">ॐ</div>`;
}

function footer(pageNumber) {
  return `<footer class="page-footer">
    <span>Goyal Silver Art · <a href="https://${BUSINESS.website}">${BUSINESS.website}</a> · WhatsApp ${BUSINESS.whatsappDisplay} · Call ${BUSINESS.callDisplay}</span>
    <span>${pageNumber.toString()}</span>
  </footer>`;
}

function coverPage() {
  return `<section class="page cover">
    ${butiBorderSvg("top")}
    ${omMark()}
    <div class="ganesh">${ganeshSvg()}</div>
    <div class="cover-centre">
      <div class="arch">
        ${jharokhaArchSvg()}
        <img class="logo" src="logo.png" alt="Goyal Silver Art">
      </div>
      <p class="cover-kicker">Product Catalogue</p>
      <p class="cover-line">Silver Jewellery Components &amp; Chains</p>
      <p class="cover-sub">Supplier &amp; Wholesaler · Johari Bazar, Jaipur</p>
    </div>
    <div class="cover-details">
      <p class="cover-name">${escapeHtml(BUSINESS.contactName)}</p>
      <p class="cover-whatsapp">WhatsApp <strong>${BUSINESS.whatsappDisplay}</strong> · Call <strong>${BUSINESS.callDisplay}</strong></p>
      <p><a href="https://${BUSINESS.website}">${BUSINESS.website}</a> · ${escapeHtml(BUSINESS.email)}</p>
      ${BUSINESS.addressLines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
      <p>GSTIN ${BUSINESS.gstin}</p>
    </div>
    ${butiBorderSvg("bottom")}
  </section>`;
}

function indexPage(entries) {
  const groups = Object.entries(CATEGORY_META).map(([category, meta]) => {
    const rows = entries
      .filter((entry) => entry.product.category === category)
      .map((entry) => {
        const where = entry.pageNumber
          ? `<span class="index-page">${entry.pageNumber.toString()}</span>`
          : `<span class="index-request">Photo on request</span>`;
        return `<li><span class="index-name">${escapeHtml(entry.product.title)}</span><span class="index-dots"></span>${where}</li>`;
      })
      .join("");
    return `<div class="index-group"><h2>${escapeHtml(meta.name)}</h2><ol>${rows}</ol></div>`;
  });

  return `<section class="page">
    ${omMark()}
    <div class="page-body">
      <h1 class="index-title">Our Items</h1>
      <p class="index-intro">Components are 925 sterling silver. All chains come in 90 purity, and some are also available in 92.5 (925), as marked on their page. Everything is sold by weight, and parcel orders start at 50 grams. Message us the item name and size on WhatsApp for current rates.</p>
      <div class="index-columns">${groups.join("")}</div>
    </div>
    ${footer(2)}
  </section>`;
}

function productPage(entry) {
  const { product, tiles, pageNumber } = entry;
  const [hero, ...thumbs] = tiles;
  const alt = escapeHtml(product.alt);
  const thumbRow = thumbs.length
    ? `<div class="thumbs">${thumbs.map((src) => `<img src="${src}" alt="${alt}">`).join("")}</div>`
    : "";

  return `<section class="page product">
    ${omMark()}
    <div class="page-body">
      <p class="product-category">${escapeHtml(CATEGORY_META[product.category].name)} · ${escapeHtml(productPurity(product))}</p>
      <h1 class="product-title ${product.title.length > LONG_TITLE_LENGTH ? "product-title-long" : ""}">${escapeHtml(product.title)}</h1>
      ${sizesLine(product)}
      <p class="product-description">${escapeHtml(product.description)}${hasLargerSizesOnOrder(product) ? ` ${LARGER_SIZES_NOTE}` : ""}</p>
      <img class="hero ${thumbs.length ? "" : "hero-solo"}" src="${hero}" alt="${alt}">
      ${thumbRow}
    </div>
    ${footer(pageNumber)}
  </section>`;
}

async function main() {
  await rm(BUILD_DIR, { recursive: true, force: true });
  await mkdir(join(BUILD_DIR, "tiles"), { recursive: true });
  await mkdir(DIST_DIR, { recursive: true });
  await prepareLogo();

  const selection = await readPhotoSelection();

  // Cover is page 1, the item list page 2, so item pages start at 3.
  let nextPage = 3;
  const entries = [];
  for (const product of products) {
    const photos = selection[product.id] ?? [];
    const tiles = [];
    for (const [index, photo] of photos.entries()) {
      const isHero = index === 0;
      const heroTile = photos.length === 1 ? SOLO_HERO_TILE : HERO_TILE;
      const name = `tiles/${product.id}-${(index + 1).toString()}.jpg`;
      await composeTile(product, photo, isHero ? heroTile : THUMB_TILE, join(BUILD_DIR, name));
      tiles.push(name);
    }
    entries.push({ product, tiles, pageNumber: tiles.length ? nextPage++ : null });
  }

  const productPages = entries.filter((entry) => entry.tiles.length).map(productPage).join("");
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Goyal Silver Art · Product Catalogue</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Jost:wght@400;500&family=Tiro+Devanagari+Hindi&display=block">
<link rel="stylesheet" href="catalog.css">
</head>
<body>
${coverPage()}
${indexPage(entries)}
${productPages}
</body>
</html>`;

  await writeFile(join(BUILD_DIR, "index.html"), html, "utf8");
  await writeFile(join(BUILD_DIR, "catalog.css"), await import("./catalog.css.mjs").then((m) => m.css), "utf8");

  execFileSync(CHROME_PATH, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    // Gives the web fonts time to load before printing.
    "--virtual-time-budget=15000",
    `--print-to-pdf=${PDF_PATH}`,
    pathToFileURL(join(BUILD_DIR, "index.html")).href,
  ], { stdio: "inherit" });

  const missing = entries.filter((entry) => !entry.tiles.length).map((entry) => entry.product.title);
  console.log(`Wrote ${PDF_PATH}`);
  console.log(`${(nextPage - 1).toString()} pages. Listed without a photo page: ${missing.join(", ") || "none"}`);
}

await main();

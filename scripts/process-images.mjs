// One-off image pipeline: resize/compress photos from images/sorted/<product>/
// into public/images/products/<category>/<product>-<n>.jpg.
//
// Originals in images/sorted/ are never modified — this only ever reads from
// there and writes into public/. Safe to re-run any time new photos land.
//
// Usage: node scripts/process-images.mjs

import { readdir, mkdir, rm } from "node:fs/promises";
import { extname, join } from "node:path";
import sharp from "sharp";

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 80;
const MAX_IMAGES_PER_PRODUCT = 5;

const SORTED_DIR = "images/sorted";
const OUTPUT_DIR = "public/images/products";

/** @type {Record<string, "components" | "chains">} */
const PRODUCT_CATEGORY = {
  "seamless-ball": "components",
  "ear-post": "components",
  "ear-hook-rawa-spring": "components",
  "ear-push": "components",
  "mogra-wire": "components",
  "rudraksh-cap": "components",
  "jump-ring": "components",
  ashtpelu: "components",
  "ball-chain": "chains",
  "mangal-sootra-chain": "chains",
  "adjustable-chain": "chains",
  "snake-chain": "chains",
  "curve-chain": "chains",
  "anchor-chain": "chains",
  "box-chain": "chains",
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

async function main() {
  await rm(OUTPUT_DIR, { recursive: true, force: true });
  await mkdir(join(OUTPUT_DIR, "components"), { recursive: true });
  await mkdir(join(OUTPUT_DIR, "chains"), { recursive: true });

  /** @type {Record<string, number>} */
  const counts = {};

  for (const [slug, category] of Object.entries(PRODUCT_CATEGORY)) {
    const sourceDir = join(SORTED_DIR, slug);
    let entries;
    try {
      entries = await readdir(sourceDir, { withFileTypes: true });
    } catch {
      counts[slug] = 0;
      continue;
    }

    const files = entries
      .filter(
        (e) => e.isFile() && IMAGE_EXTENSIONS.has(extname(e.name).toLowerCase())
      )
      .map((e) => e.name)
      .sort()
      .slice(0, MAX_IMAGES_PER_PRODUCT);

    let n = 0;
    for (const file of files) {
      n += 1;
      const outPath = join(OUTPUT_DIR, category, `${slug}-${n}.jpg`);
      await sharp(join(sourceDir, file))
        .rotate() // respect EXIF orientation
        .resize(MAX_DIMENSION, MAX_DIMENSION, {
          fit: "inside",
          withoutEnlargement: true,
        })
        .jpeg({ quality: JPEG_QUALITY })
        .toFile(outPath);
    }
    counts[slug] = n;
  }

  console.log("Processed image counts:");
  for (const [slug, count] of Object.entries(counts)) {
    console.log(`  ${slug}: ${count}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

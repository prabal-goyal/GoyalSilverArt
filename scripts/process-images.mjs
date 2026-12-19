// Image pipeline: resize/compress photos from images/sorted/<product>/
// into public/images/products/<category>/<product>-<n>.jpg.
//
// Originals in images/sorted/ are never modified: this only ever reads from
// there and writes into public/. Safe to re-run any time new photos land.
//
// Only files directly inside each product folder are used (subfolders such as
// old/ are ignored), in filename order. A filename containing "-closeup-" is a
// product shot on the velvet backdrop: it is turned to run left to right and
// cropped square around the product (see scripts/lib/product-crop.mjs), so the
// cards look consistent. Every other photo is only resized.
//
// Usage (from the repo root): node scripts/process-images.mjs

import { readdir, mkdir, rm } from "node:fs/promises";
import { extname, join } from "node:path";
import sharp from "sharp";

import { products } from "../src/lib/products.ts";
import { frameCloseup } from "./lib/product-crop.mjs";

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 80;
const MAX_IMAGES_PER_PRODUCT = 8;

const SORTED_DIR = "images/sorted";
const OUTPUT_DIR = "public/images/products";
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

// Product cards and the pop-up show square images.
const CARD_ASPECT = 1;

async function processPhoto(sourcePath, outputPath, isChain) {
  const pipeline = sourcePath.includes("-closeup-")
    ? await frameCloseup(sourcePath, { isChain, aspect: CARD_ASPECT })
    : sharp(sourcePath).rotate(); // respect EXIF orientation
  await pipeline
    .resize(MAX_DIMENSION, MAX_DIMENSION, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY })
    .toFile(outputPath);
}

async function listPhotos(productId) {
  let entries;
  try {
    entries = await readdir(join(SORTED_DIR, productId), { withFileTypes: true });
  } catch {
    return [];
  }
  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort()
    .slice(0, MAX_IMAGES_PER_PRODUCT);
}

async function main() {
  await rm(OUTPUT_DIR, { recursive: true, force: true });
  await mkdir(join(OUTPUT_DIR, "components"), { recursive: true });
  await mkdir(join(OUTPUT_DIR, "chains"), { recursive: true });

  const mismatches = [];
  console.log("Processed image counts:");
  for (const product of products) {
    const files = await listPhotos(product.id);
    for (const [index, file] of files.entries()) {
      const outPath = join(OUTPUT_DIR, product.category, `${product.id}-${(index + 1).toString()}.jpg`);
      await processPhoto(join(SORTED_DIR, product.id, file), outPath, product.category === "chains");
    }
    console.log(`  ${product.id}: ${files.length.toString()}`);
    if (files.length !== product.images.length) {
      mismatches.push(`${product.id}: products.ts lists ${product.images.length.toString()}, processed ${files.length.toString()}`);
    }
  }

  if (mismatches.length > 0) {
    console.error(`\nUpdate the image counts in src/lib/products.ts:\n  ${mismatches.join("\n  ")}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

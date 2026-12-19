// Step 1 of the catalogue build: copies every photo listed in catalog/photos.json into
// catalog/build/photos/<productId>/<name>.jpg, upright and at most PREPARED_MAX_DIMENSION.
// Close-ups on the velvet backdrop ("-closeup-" in the filename) are cropped around the
// product first, so small parts stay sharp after background removal.
//
// Usage (from the repo root): node catalog/prepare-photos.mjs

import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

import { productCropRegion } from "../scripts/lib/product-crop.mjs";
import { products } from "../src/lib/products.ts";
import { PREPARED_DIR, SORTED_DIR, readSelection } from "./photo-selection.mjs";

// Large enough for a full-width A4 photo at print quality.
const PREPARED_MAX_DIMENSION = 2400;
const JPEG_QUALITY = 90;

const selection = await readSelection();
let written = 0;
for (const [productId, entries] of selection) {
  const product = products.find((candidate) => candidate.id === productId);
  if (!product) throw new Error(`photos.json has an id not in products.ts: ${productId}`);
  await mkdir(join(PREPARED_DIR, productId), { recursive: true });
  for (const { file, stem } of entries) {
    const source = join(SORTED_DIR, productId, file);
    if (!existsSync(source)) throw new Error(`photos.json lists a missing photo: ${source}`);
    const target = join(PREPARED_DIR, productId, `${stem}.jpg`);
    if (existsSync(target)) continue;

    let pipeline = sharp(source).rotate();
    if (file.includes("-closeup-")) pipeline = pipeline.extract(await productCropRegion(source, { isChain: product.category === "chains" }));
    await pipeline
      .resize(PREPARED_MAX_DIMENSION, PREPARED_MAX_DIMENSION, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: JPEG_QUALITY })
      .toFile(target);
    written++;
  }
}
console.log(`Prepared ${written.toString()} new photo(s) in ${PREPARED_DIR}`);

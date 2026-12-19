// Reads catalog/photos.json: { productId: [entry, ...] } in page order, first = large photo.
// An entry is a filename from images/sorted/<productId>/ (cut out of its background and
// placed on the blush tile), or { "file": ..., "style": "photo" } to show the photo itself.
// catalog/remove-bg.py reads the same file and must agree on this format.

import { readFile } from "node:fs/promises";
import { join, parse } from "node:path";

export const REPO_ROOT = join(import.meta.dirname, "..");
export const SORTED_DIR = join(REPO_ROOT, "images/sorted");
export const PREPARED_DIR = join(REPO_ROOT, "catalog/build/photos");
export const CUTOUT_DIR = join(REPO_ROOT, "catalog/build/cutouts");

/** @returns {Promise<Map<string, { file: string, style: "cutout" | "photo", stem: string }[]>>} */
export async function readSelection() {
  const raw = JSON.parse(await readFile(join(REPO_ROOT, "catalog/photos.json"), "utf8"));
  const selection = new Map();
  for (const [productId, entries] of Object.entries(raw)) {
    selection.set(
      productId,
      entries.map((entry) => {
        const file = typeof entry === "string" ? entry : entry.file;
        const style = typeof entry === "string" ? "cutout" : entry.style;
        if (style !== "cutout" && style !== "photo") {
          throw new Error(`photos.json: unknown style "${String(style)}" for ${productId}/${file}`);
        }
        return { file, style, stem: parse(file).name };
      })
    );
  }
  return selection;
}

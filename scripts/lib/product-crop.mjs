// Finds the product on a velvet close-up photo and returns a square crop
// around it. Shared by the website pipeline (scripts/process-images.mjs) and
// the PDF catalogue (catalog/prepare-photos.mjs).

import sharp from "sharp";

// Product detection on close-ups runs on a small copy for speed; the blur
// smooths out velvet lint specks so they don't read as silver.
const DETECT_SIZE = 300;
const DETECT_BLUR = 1.2;
// Silver reads as bright green-channel pixels; the magenta velvet is red-heavy
// with a dark green channel.
const SILVER_MIN_GREEN = 110;
const SILVER_MAX_RED_MINUS_GREEN = 60;
// Ignore the outermost 2% of silver pixels on each side, so a few stray
// specks far from the product can't stretch the crop.
const OUTLIER_FRACTION = 0.02;
const CROP_PADDING = 0.15;
// Never zoom in tighter than this share of the photo's short side: a very
// tight crop of a phone photo looks soft.
const MIN_CROP_SHARE = 0.45;
// For chain, a product this many times longer than it is wide is a length
// laid across the frame. Chain repeats along its length, so the crop frames a
// section of it (sized from its width) rather than the whole run, which would
// leave a thin line in a field of velvet. Parts laid out in a row can be just
// as long and thin but must stay whole, hence the caller's isChain flag.
const ELONGATED_RATIO = 4;
const MIN_ELONGATED_CROP_SHARE = 0.3;

function percentile(sorted, fraction) {
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * fraction))];
}

/**
 * Square crop region (in original pixels) around the silver product on a velvet close-up.
 * @param {string} sourcePath
 * @param {{ isChain: boolean }} options
 */
export async function productCropRegion(sourcePath, { isChain }) {
  const image = sharp(sourcePath).rotate();
  const { width, height } = await image.clone().metadata().then((meta) =>
    // EXIF orientations 5-8 swap width and height after rotate().
    (meta.orientation ?? 1) >= 5
      ? { width: meta.height, height: meta.width }
      : { width: meta.width, height: meta.height }
  );
  const { data, info } = await image
    .resize(DETECT_SIZE, DETECT_SIZE, { fit: "inside" })
    .blur(DETECT_BLUR)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const xs = [];
  const ys = [];
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 3;
      const red = data[i];
      const green = data[i + 1];
      if (green >= SILVER_MIN_GREEN && red - green <= SILVER_MAX_RED_MINUS_GREEN) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  if (xs.length === 0) {
    throw new Error(`No product found in close-up ${sourcePath}; rename it without "-closeup-" to skip cropping.`);
  }
  xs.sort((a, b) => a - b);
  ys.sort((a, b) => a - b);

  const scale = width / info.width;
  const left = percentile(xs, OUTLIER_FRACTION) * scale;
  const right = (percentile(xs, 1 - OUTLIER_FRACTION) + 1) * scale;
  const top = percentile(ys, OUTLIER_FRACTION) * scale;
  const bottom = (percentile(ys, 1 - OUTLIER_FRACTION) + 1) * scale;

  const shortSide = Math.min(width, height);
  const productLong = Math.max(right - left, bottom - top);
  const productShort = Math.min(right - left, bottom - top);
  const isElongated = isChain && productLong >= productShort * ELONGATED_RATIO;
  const productSide = (isElongated ? productShort : productLong) * (1 + CROP_PADDING * 2);
  const minShare = isElongated ? MIN_ELONGATED_CROP_SHARE : MIN_CROP_SHARE;
  const side = Math.round(Math.min(shortSide, Math.max(productSide, shortSide * minShare)));
  const clamp = (value, max) => Math.round(Math.min(Math.max(value, 0), max));
  return {
    left: clamp((left + right) / 2 - side / 2, width - side),
    top: clamp((top + bottom) / 2 - side / 2, height - side),
    width: side,
    height: side,
  };
}

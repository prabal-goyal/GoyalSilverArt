// Frames a velvet close-up photo consistently: finds the silver product, turns
// it to run left to right if it was laid out top to bottom, and crops around it
// to the requested shape. The photo itself is otherwise
// untouched, except that a blue cast is removed from photos marked "-bluecast-". Shared by the
// website pipeline (scripts/process-images.mjs) and the PDF catalogue
// (catalog/build-catalog.mjs).

import sharp from "sharp";

// Product detection runs on a small copy for speed; the blur smooths out
// velvet lint specks so they don't read as silver.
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
// A product this much taller than wide (a hanging chain, a column of parts)
// is turned a quarter so every close-up runs the same way.
const TURN_RATIO = 1.5;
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
// Phone white balance sometimes turns silver blue against the red velvet. Photos
// with this in their filename get that cast removed.
const BLUE_CAST_MARKER = "-bluecast-";
// How far blue must exceed red for a pixel to be fully corrected. Below that the
// correction fades out, so edges against the velvet stay smooth.
const BLUE_CAST_RAMP = 30;

function percentile(sorted, fraction) {
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * fraction))];
}

/**
 * Turns blue-tinted silver neutral grey, in place, keeping its light and shade.
 * The velvet is always redder than it is blue, so it is never touched.
 */
function removeBlueCast(data, channels) {
  for (let i = 0; i < data.length; i += channels) {
    const [red, green, blue] = [data[i], data[i + 1], data[i + 2]];
    if (blue <= red) continue;
    const strength = Math.min(1, (blue - red) / BLUE_CAST_RAMP);
    const grey = red * 0.2 + green * 0.5 + blue * 0.3;
    data[i] = Math.round(red + (grey - red) * strength);
    data[i + 1] = Math.round(green + (grey - green) * strength);
    data[i + 2] = Math.round(blue + (grey - blue) * strength);
  }
}

/** Upright photo size and the bounding box of the silver in it, in original pixels. */
async function detectProduct(sourcePath) {
  const image = sharp(sourcePath).rotate();
  const meta = await image.clone().metadata();
  // EXIF orientations 5-8 swap width and height after rotate().
  const swapped = (meta.orientation ?? 1) >= 5;
  const width = swapped ? meta.height : meta.width;
  const height = swapped ? meta.width : meta.height;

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
      if (data[i + 1] >= SILVER_MIN_GREEN && data[i] - data[i + 1] <= SILVER_MAX_RED_MINUS_GREEN) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  if (xs.length === 0) {
    throw new Error(`No product found in close-up ${sourcePath}; rename it without "-closeup-" to skip framing.`);
  }
  xs.sort((a, b) => a - b);
  ys.sort((a, b) => a - b);

  const scale = width / info.width;
  return {
    width,
    height,
    left: percentile(xs, OUTLIER_FRACTION) * scale,
    right: (percentile(xs, 1 - OUTLIER_FRACTION) + 1) * scale,
    top: percentile(ys, OUTLIER_FRACTION) * scale,
    bottom: (percentile(ys, 1 - OUTLIER_FRACTION) + 1) * scale,
  };
}

/**
 * A close-up framed around its product: turned to run left to right if needed and
 * cropped to `aspect` (width / height of the result), with any marked blue cast removed.
 * Returns a sharp pipeline for the caller to resize and encode.
 * @param {string} sourcePath
 * @param {{ isChain: boolean, aspect: number }} options
 */
export async function frameCloseup(sourcePath, { isChain, aspect }) {
  const box = await detectProduct(sourcePath);
  const productWidth = box.right - box.left;
  const productHeight = box.bottom - box.top;
  const turn = productHeight > productWidth * TURN_RATIO;
  // Work in the upright photo's coordinates: after a quarter turn, the
  // result's width comes from the photo's height.
  const cropAspect = turn ? 1 / aspect : aspect;

  const isElongated =
    isChain && Math.max(productWidth, productHeight) >= Math.min(productWidth, productHeight) * ELONGATED_RATIO;
  const runsAcross = productWidth >= productHeight;
  // An elongated chain only needs its thickness in frame, not its full run.
  const needWidth = (isElongated && runsAcross ? 0 : productWidth) * (1 + CROP_PADDING * 2);
  const needHeight = (isElongated && !runsAcross ? 0 : productHeight) * (1 + CROP_PADDING * 2);

  const minSide = Math.min(box.width, box.height) * (isElongated ? MIN_ELONGATED_CROP_SHARE : MIN_CROP_SHARE);
  // minSide applies to the crop's shorter side.
  const minHeight = cropAspect >= 1 ? minSide : minSide / cropAspect;
  let cropHeight = Math.max(needHeight, needWidth / cropAspect, minHeight);
  let cropWidth = cropHeight * cropAspect;
  if (cropWidth > box.width) {
    cropWidth = box.width;
    cropHeight = cropWidth / cropAspect;
  }
  if (cropHeight > box.height) {
    cropHeight = box.height;
    cropWidth = cropHeight * cropAspect;
  }
  cropWidth = Math.floor(cropWidth);
  cropHeight = Math.floor(cropHeight);

  const clamp = (value, max) => Math.round(Math.min(Math.max(value, 0), max));
  const region = {
    left: clamp((box.left + box.right) / 2 - cropWidth / 2, box.width - cropWidth),
    top: clamp((box.top + box.bottom) / 2 - cropHeight / 2, box.height - cropHeight),
    width: cropWidth,
    height: cropHeight,
  };

  // Crop in its own pass: sharp would otherwise apply the quarter turn before the
  // crop, and only allows one rotation per pipeline besides the EXIF one.
  const { data, info } = await sharp(sourcePath).rotate().extract(region).raw().toBuffer({ resolveWithObject: true });
  if (sourcePath.includes(BLUE_CAST_MARKER)) removeBlueCast(data, info.channels);
  const framed = sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  return turn ? framed.rotate(270) : framed;
}

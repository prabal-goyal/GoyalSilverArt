// Hand-drawn SVG ornaments for the catalogue cover. Line art only, in the
// light rose/peach palette, so they print crisply at any size.

const ROSE = "#c46a6a";
const PEACH = "#f2b896";

/** Simple, friendly line-art Ganesh ji: crown, wide ears, tilak, trunk curling to his left. */
export function ganeshSvg() {
  return `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ganesh ji">
  <g fill="none" stroke="${ROSE}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <!-- crown (mukut) with finial -->
    <path d="M36 34 C36 22 42 14 50 10 C58 14 64 22 64 34 Z" fill="${PEACH}" fill-opacity="0.45"/>
    <path d="M38 28 H62"/>
    <circle cx="44" cy="22" r="1.5" fill="${ROSE}" stroke="none"/>
    <circle cx="50" cy="19" r="1.8" fill="${ROSE}" stroke="none"/>
    <circle cx="56" cy="22" r="1.5" fill="${ROSE}" stroke="none"/>
    <circle cx="50" cy="6" r="2.6" fill="${ROSE}" stroke="none"/>
    <!-- ears -->
    <path d="M36 38 C22 28 8 36 10 52 C12 66 26 70 36 60"/>
    <path d="M64 38 C78 28 92 36 90 52 C88 66 74 70 64 60"/>
    <!-- head -->
    <path d="M36 34 C32 44 34 56 42 62"/>
    <path d="M64 34 C68 44 66 56 58 62"/>
    <!-- tilak and eyes -->
    <path d="M47 37 Q50 42 53 37" stroke="${ROSE}"/>
    <circle cx="50" cy="43" r="1.4" fill="${ROSE}" stroke="none"/>
    <path d="M41 47 Q43 45.5 45 47"/>
    <path d="M55 47 Q57 45.5 59 47"/>
    <!-- tusk -->
    <path d="M59 60 L65 66"/>
    <!-- trunk -->
    <path d="M44 52 C44 66 46 76 42 86 C39 94 30 94 30 87 C30 82 36 81 37 85"/>
    <path d="M56 52 C56 66 54 80 50 90 C47 98 36 102 30 96"/>
  </g>
</svg>`;
}

/** Pointed jharokha (window) arch with a finial, framing the logo. */
export function jharokhaArchSvg() {
  return `<svg viewBox="0 0 92 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="none">
  <g fill="none" stroke-linecap="round">
    <path d="M4 112 V52 C4 30 28 16 46 6 C64 16 88 30 88 52 V112" stroke="${PEACH}" stroke-width="0.7"/>
    <path d="M8 112 V53 C8 33 30 20 46 11 C62 20 84 33 84 53 V112" stroke="${ROSE}" stroke-width="0.35"/>
    <circle cx="46" cy="3" r="1.4" fill="${ROSE}"/>
    <path d="M1 112 H91" stroke="${PEACH}" stroke-width="0.7"/>
  </g>
</svg>`;
}

/** A row of small four-petal block-print flowers, the Rajasthani accent on the cover. */
export function butiBorderSvg(position) {
  const id = `buti-${position}`;
  return `<svg class="buti-border ${position}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <pattern id="${id}" width="34" height="34" patternUnits="userSpaceOnUse">
      <g transform="translate(17 17)">
        <ellipse rx="3.2" ry="7" fill="${PEACH}" fill-opacity="0.75"/>
        <ellipse rx="3.2" ry="7" transform="rotate(90)" fill="${PEACH}" fill-opacity="0.75"/>
        <circle r="2.4" fill="${ROSE}"/>
      </g>
      <circle cx="0" cy="17" r="1.3" fill="${ROSE}" fill-opacity="0.6"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#${id})"/>
</svg>`;
}

// Product catalog — plain typed data, not a CMS/DB, so the client can
// hand-edit titles/descriptions later with compiler-checked shape.
//
// Images are populated by scripts/process-images.mjs from
// images/sorted/<id>/ into public/images/products/<category>/<id>-<n>.jpg.
// Re-run that script after adding new photos, then update the counts below
// (the script reports any count that doesn't match).

export type ProductCategory = "components" | "chains";

export interface ProductVariant {
  label: string;
  /** Optional spec shown alongside the size, e.g. pieces-per-gram for weight-ordered items. */
  spec?: string;
}

export interface Product {
  id: string;
  category: ProductCategory;
  title: string;
  description: string;
  variants?: ProductVariant[];
  images: string[];
  alt: string;
}

export const CATEGORY_META: Record<
  ProductCategory,
  { name: string; slug: string; description: string }
> = {
  components: {
    name: "Jewellery Components",
    slug: "components",
    description:
      "925 sterling silver findings: ear posts, hooks, caps, rings, clasps, wire, and beads for jewellery assembly.",
  },
  chains: {
    name: "Silver Chain",
    slug: "chains",
    description:
      "925 sterling silver chain in ball, bead, and link constructions, sold by weight.",
  },
};

/** Builds the public image paths for a product from its id and photo count. */
function images(category: ProductCategory, id: string, count: number): string[] {
  return Array.from(
    { length: count },
    (_, i) => `/images/products/${category}/${id}-${(i + 1).toString()}.jpg`
  );
}

export const products: Product[] = [
  // ---- Jewellery Components ----
  {
    id: "seamless-ball",
    category: "components",
    title: "Seamless Ball",
    description:
      "Smooth, seamless silver balls with a through-hole for stringing and chain assembly.",
    variants: [
      { label: "3mm", spec: "~31-32 / ~26 / ~15-16 pcs per gram" },
      { label: "4mm", spec: "~10 / ~9 pcs per gram" },
      { label: "5mm", spec: "~5 / ~3-4 pcs per gram" },
    ],
    images: images("components", "seamless-ball", 3),
    alt: "925 sterling silver seamless balls",
  },
  {
    id: "ear-post",
    category: "components",
    title: "Ear Post",
    description: "Straight silver ear posts for stud earrings.",
    variants: [{ label: "11mm" }, { label: "13mm" }],
    images: images("components", "ear-post", 2),
    alt: "925 sterling silver ear posts",
  },
  {
    id: "ear-hook-rawa-spring",
    category: "components",
    title: "Ear Hook (Rawa/Spring)",
    description:
      "Fish-hook style ear wires with a spring coil detail, for drop and dangle earrings.",
    images: images("components", "ear-hook-rawa-spring", 3),
    alt: "925 sterling silver ear hooks with spring coil detail",
  },
  {
    id: "ear-push",
    category: "components",
    title: "Ear Push",
    description:
      "Silver earring backs (butterfly clutches) that secure posts in place.",
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "ear-push", 4),
    alt: "925 sterling silver earring backs",
  },
  {
    id: "mogra-wire",
    category: "components",
    title: "Mogra Wire",
    description:
      "Cut silver wire with a ball end, sold in bundles, for mogra flower assemblies.",
    variants: [{ label: "28-30 gauge", spec: "2.5\" length" }],
    images: images("components", "mogra-wire", 3),
    alt: "925 sterling silver mogra wire bundles",
  },
  {
    id: "rudraksh-cap",
    category: "components",
    title: "Rudraksh Cap",
    description: "Flower-shaped silver caps designed to sit over rudraksha beads.",
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "rudraksh-cap", 4),
    alt: "925 sterling silver flower-shaped rudraksh caps",
  },
  {
    id: "jump-ring",
    category: "components",
    title: "Jump Ring",
    description: "Open silver jump rings for linking chain and findings.",
    variants: [{ label: "3mm – 8mm" }],
    images: images("components", "jump-ring", 4),
    alt: "925 sterling silver jump rings",
  },
  {
    id: "ashtpelu",
    category: "components",
    title: "Ashtpelu",
    description:
      "Faceted, octagonal-cut silver beads for decorative stringing.",
    variants: [{ label: "4mm" }, { label: "6mm" }],
    images: images("components", "ashtpelu", 2),
    alt: "925 sterling silver faceted octagonal ashtpelu beads",
  },
  {
    id: "fourpehlu",
    category: "components",
    title: "Fourpehlu",
    description: "Four-sided cut silver beads for decorative stringing.",
    images: images("components", "fourpehlu", 2),
    alt: "925 sterling silver four-sided fourpehlu beads",
  },
  {
    id: "fish-lock",
    category: "components",
    title: "Fish Lock (Imported)",
    description: "Imported silver fish lock clasps for finishing chains and necklaces.",
    images: images("components", "fish-lock", 3),
    alt: "925 sterling silver imported fish lock clasps",
  },
  {
    id: "lobster-lock",
    category: "components",
    title: "Lobster Lock",
    description: "Silver lobster claw clasps for finishing chains and necklaces.",
    images: images("components", "lobster-lock", 3),
    alt: "925 sterling silver lobster lock clasps",
  },
  {
    id: "spring-lock",
    category: "components",
    title: "Spring Lock",
    description: "Round silver spring ring clasps for finishing chains and bracelets.",
    images: images("components", "spring-lock", 4),
    alt: "925 sterling silver spring ring clasps",
  },

  // ---- Silver Chain ----
  {
    id: "ball-chain",
    category: "chains",
    title: "Ball Chain",
    description: "Classic silver ball chain, sold by weight, custom lengths available.",
    images: images("chains", "ball-chain", 3),
    alt: "925 sterling silver ball chain",
  },
  {
    id: "mangal-sootra-chain",
    category: "chains",
    title: "Mangal Sootra Chain (MS Chain)",
    description:
      "Traditional black-and-silver beaded chain for mangalsutra assemblies.",
    images: images("chains", "mangal-sootra-chain", 2),
    alt: "925 sterling silver mangal sootra chain with black beads",
  },
  {
    id: "adjustable-chain",
    category: "chains",
    title: "Adjustable Chain",
    description:
      "Silver chain with a sliding bead closure for an adjustable finished length.",
    images: images("chains", "adjustable-chain", 2),
    alt: "925 sterling silver adjustable chain with sliding bead closure",
  },
  {
    id: "snake-chain",
    category: "chains",
    title: "Snake Chain",
    description: "Smooth, flexible silver snake chain in round and flat profiles.",
    images: images("chains", "snake-chain", 2),
    alt: "925 sterling silver snake chain",
  },
  {
    id: "curb-chain",
    category: "chains",
    title: "Curb Chain",
    description: "Silver curb chain with flattened, interlocking links.",
    images: images("chains", "curb-chain", 6),
    alt: "925 sterling silver curb chain",
  },
  {
    id: "anchor-chain",
    category: "chains",
    title: "Anchor Chain",
    description: "Classic oval-link silver anchor/cable chain.",
    images: images("chains", "anchor-chain", 6),
    alt: "925 sterling silver anchor chain",
  },
  {
    id: "box-chain",
    category: "chains",
    title: "Box Chain",
    description: "Silver chain with a square-profile, interlocking box link.",
    images: images("chains", "box-chain", 8),
    alt: "925 sterling silver box chain",
  },
  {
    id: "dev-shree-chain",
    category: "chains",
    title: "Dev Shree Chain",
    description: "Silver Dev Shree chain with a braided-look link.",
    images: images("chains", "dev-shree-chain", 2),
    alt: "925 sterling silver Dev Shree chain",
  },
  {
    id: "figaro-chain",
    category: "chains",
    title: "Figaro Chain",
    description: "Silver figaro chain, sold by weight.",
    images: images("chains", "figaro-chain", 3),
    alt: "925 sterling silver figaro chain",
  },
  {
    id: "fox-chain",
    category: "chains",
    title: "Fox Chain",
    description: "Silver fox chain with a dense, woven link.",
    images: images("chains", "fox-chain", 3),
    alt: "925 sterling silver fox chain",
  },
  {
    id: "gori-chain",
    category: "chains",
    title: "Gori Chain",
    description: "Silver Gori chain, sold by weight.",
    images: images("chains", "gori-chain", 2),
    alt: "925 sterling silver Gori chain",
  },
  {
    id: "hardik-chain",
    category: "chains",
    title: "Hardik Chain",
    description: "Silver Hardik chain with large oval links.",
    images: images("chains", "hardik-chain", 2),
    alt: "925 sterling silver Hardik chain with large oval links",
  },
  {
    id: "pndc-chain",
    category: "chains",
    title: "PNDC Chain",
    description: "Silver PNDC chain, sold by weight.",
    images: images("chains", "pndc-chain", 2),
    alt: "925 sterling silver PNDC chain",
  },
  {
    id: "rassa-chain",
    category: "chains",
    title: "Rassa Chain",
    description: "Silver rassa (rope) chain with a twisted link.",
    images: images("chains", "rassa-chain", 2),
    alt: "925 sterling silver rassa rope chain",
  },
  {
    id: "s-chain",
    category: "chains",
    title: "S Chain",
    description: "Silver S chain, sold by weight.",
    images: images("chains", "s-chain", 5),
    alt: "925 sterling silver S chain",
  },
  {
    id: "sachin-chain",
    category: "chains",
    title: "Sachin Chain",
    description: "Silver Sachin chain, sold by weight.",
    images: images("chains", "sachin-chain", 2),
    alt: "925 sterling silver Sachin chain",
  },
  {
    id: "sitara-chain",
    category: "chains",
    title: "Sitara Chain",
    description: "Silver Sitara chain, sold by weight.",
    images: images("chains", "sitara-chain", 4),
    alt: "925 sterling silver Sitara chain",
  },
  {
    id: "tb-gol-chain",
    category: "chains",
    title: "TB Gol Chain",
    description: "Silver TB Gol chain, sold by weight.",
    images: images("chains", "tb-gol-chain", 4),
    alt: "925 sterling silver TB Gol chain",
  },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

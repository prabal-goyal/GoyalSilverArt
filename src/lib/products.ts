// Product catalog — plain typed data, not a CMS/DB, so the client can
// hand-edit titles/descriptions later with compiler-checked shape.
//
// Images are populated by scripts/process-images.mjs from
// images/sorted/<id>/ into public/images/products/<category>/<id>-<n>.jpg.
// Re-run that script after adding new photos, then update the counts below.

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
      "925 sterling silver findings — ear posts, hooks, caps, rings, wire, and beads for jewellery assembly.",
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
    images: images("components", "seamless-ball", 0),
    alt: "925 sterling silver seamless balls",
  },
  {
    id: "ear-post",
    category: "components",
    title: "Ear Post",
    description: "Straight silver ear posts for stud earrings.",
    variants: [{ label: "11mm" }, { label: "13mm" }],
    images: images("components", "ear-post", 5),
    alt: "925 sterling silver ear posts",
  },
  {
    id: "ear-hook-rawa-spring",
    category: "components",
    title: "Ear Hook (Rawa/Spring)",
    description:
      "Fish-hook style ear wires with a spring coil detail, for drop and dangle earrings.",
    images: images("components", "ear-hook-rawa-spring", 5),
    alt: "925 sterling silver ear hooks with spring coil detail",
  },
  {
    id: "ear-push",
    category: "components",
    title: "Ear Push",
    description:
      "Silver earring backs (butterfly clutches) that secure posts in place.",
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "ear-push", 5),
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
    images: images("components", "rudraksh-cap", 2),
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
    images: images("components", "ashtpelu", 5),
    alt: "925 sterling silver faceted octagonal ashtpelu beads",
  },

  // ---- Silver Chain ----
  {
    id: "ball-chain",
    category: "chains",
    title: "Ball Chain",
    description: "Classic silver ball chain, sold by weight, custom lengths available.",
    images: images("chains", "ball-chain", 2),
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
    description: "Smooth, flexible silver snake chain with a rounded profile.",
    images: images("chains", "snake-chain", 1),
    alt: "925 sterling silver snake chain",
  },
  {
    id: "curve-chain",
    category: "chains",
    title: "Curve Chain",
    description: "Silver chain with a gently curved link profile.",
    images: images("chains", "curve-chain", 1),
    alt: "925 sterling silver curve chain",
  },
  {
    id: "anchor-chain",
    category: "chains",
    title: "Anchor Chain",
    description: "Classic oval-link silver anchor/cable chain.",
    images: images("chains", "anchor-chain", 1),
    alt: "925 sterling silver anchor chain",
  },
  {
    id: "box-chain",
    category: "chains",
    title: "Box Chain",
    description: "Silver chain with a square-profile, interlocking box link.",
    images: images("chains", "box-chain", 0),
    alt: "925 sterling silver box chain",
  },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

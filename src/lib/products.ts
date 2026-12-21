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

export interface CategoryMeta {
  /** Short name for navigation and breadcrumbs. */
  name: string;
  slug: string;
  /** Page H1, worded the way buyers search. */
  heading: string;
  /** Browser-tab and search-result title (the site name is appended). */
  metaTitle: string;
  /** Meta description and intro copy, kept under ~155 characters. */
  description: string;
  /** H2 and paragraphs for the buying-guide block under the product grid. */
  guide: { heading: string; paragraphs: readonly string[] };
}

export const CATEGORY_META: Record<ProductCategory, CategoryMeta> = {
  components: {
    name: "Jewellery Components",
    slug: "components",
    heading: "925 Silver Jewellery Findings and Components",
    metaTitle: "925 Silver Jewellery Findings Wholesale",
    description:
      "Wholesale 925 sterling silver findings from Jaipur: seamless balls, lobster and spring locks, ear posts, ear hooks, ear push, caps, jump rings and beads.",
    guide: {
      heading: "Buying 925 silver findings wholesale",
      paragraphs: [
        "Every component on this page is 925 sterling silver and is sold by weight. Where it matters we list pieces per gram, so you can work out how many pieces a given weight gives you: 3mm seamless balls, for example, run from about 15 to 32 pieces per gram depending on the variant.",
        "We supply jewellery manufacturers, wholesalers, retailers and workshops across India. Send the item, size and quantity on WhatsApp and we reply with a quote. Every order is billed with a GST invoice.",
      ],
    },
  },
  chains: {
    name: "Silver Chain",
    slug: "chains",
    heading: "925 Sterling Silver Chain, Wholesale",
    metaTitle: "925 Sterling Silver Chain Wholesale",
    description:
      "Wholesale 925 sterling silver chain from Jaipur, sold by weight: ball, box, snake, curb, figaro, anchor, rope and mangalsutra chain, plus trade designs.",
    guide: {
      heading: "Buying 925 silver chain wholesale",
      paragraphs: [
        "All our chain is 925 sterling silver and is sold by weight. Alongside the classic styles (ball, box, snake, curb, anchor, figaro, fox and rope chain) we make designs known in the Jaipur trade by their market names, such as Sitara, Gori and Hardik chain.",
        "We supply jewellery manufacturers, wholesalers, retailers and workshops across India. Send the design, size and weight you need on WhatsApp and we reply with a quote. Every order is billed with a GST invoice.",
      ],
    },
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
      "925 sterling silver seamless balls with a through-hole, for stringing, chain making and jewellery assembly. Sold by weight.",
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
    description:
      "925 sterling silver ear posts for stud earrings, supplied in bulk.",
    variants: [{ label: "11mm" }, { label: "13mm" }],
    images: images("components", "ear-post", 2),
    alt: "925 sterling silver ear posts",
  },
  {
    id: "ear-hook-rawa-spring",
    category: "components",
    title: "Ear Hook (Rawa/Spring)",
    description:
      "925 sterling silver ear hooks (fish-hook ear wires) with a rawa or spring coil detail, for drop and dangle earrings.",
    images: images("components", "ear-hook-rawa-spring", 3),
    alt: "925 sterling silver ear hooks with spring coil detail",
  },
  {
    id: "ear-push",
    category: "components",
    title: "Ear Push",
    description:
      "925 sterling silver ear push backs (earring backs, butterfly clutches) that hold ear posts in place.",
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "ear-push", 4),
    alt: "925 sterling silver earring backs",
  },
  {
    id: "rudraksh-cap",
    category: "components",
    title: "Rudraksh Cap",
    description:
      "925 sterling silver rudraksh caps: flower-shaped bead caps that sit over rudraksha beads.",
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "rudraksh-cap", 4),
    alt: "925 sterling silver flower-shaped rudraksh caps",
  },
  {
    id: "ashtpelu",
    category: "components",
    title: "Ashtpelu",
    description:
      "Ashtpelu: faceted, octagonal-cut 925 sterling silver beads for stringing and bead jewellery.",
    variants: [{ label: "4mm" }, { label: "6mm" }],
    images: images("components", "ashtpelu", 2),
    alt: "925 sterling silver faceted octagonal ashtpelu beads",
  },
  {
    id: "fourpehlu",
    category: "components",
    title: "Fourpehlu",
    description:
      "Fourpehlu: four-sided cut 925 sterling silver beads for stringing and bead jewellery.",
    images: images("components", "fourpehlu", 2),
    alt: "925 sterling silver four-sided fourpehlu beads",
  },
  {
    id: "fish-lock",
    category: "components",
    title: "Fish Lock (Imported)",
    description:
      "Imported fish lock clasps in 925 sterling silver, for finishing chains and necklaces.",
    images: images("components", "fish-lock", 3),
    alt: "925 sterling silver imported fish lock clasps",
  },
  {
    id: "lobster-lock",
    category: "components",
    title: "Lobster Lock",
    description:
      "925 sterling silver lobster locks (lobster claw clasps) for finishing chains, necklaces and bracelets.",
    images: images("components", "lobster-lock", 3),
    alt: "925 sterling silver lobster lock clasps",
  },
  {
    id: "spring-lock",
    category: "components",
    title: "Spring Lock",
    description:
      "925 sterling silver spring locks (spring ring clasps) for finishing chains and bracelets.",
    images: images("components", "spring-lock", 4),
    alt: "925 sterling silver spring ring clasps",
  },

  // Not re-photographed in the 2026-12-18 batch: kept last until new photos arrive.
  {
    id: "mogra-wire",
    category: "components",
    title: "Mogra Wire",
    description:
      "925 sterling silver mogra wire: cut wire with a ball end, sold in bundles for mogra flower jewellery.",
    variants: [{ label: "28-30 gauge", spec: "2.5\" length" }],
    images: images("components", "mogra-wire", 3),
    alt: "925 sterling silver mogra wire bundles",
  },
  {
    id: "jump-ring",
    category: "components",
    title: "Jump Ring",
    description:
      "Open 925 sterling silver jump rings for linking chain, clasps and findings.",
    variants: [{ label: "3mm – 8mm" }],
    images: images("components", "jump-ring", 4),
    alt: "925 sterling silver jump rings",
  },

  // ---- Silver Chain ----
  {
    id: "ball-chain",
    category: "chains",
    title: "Ball Chain",
    description:
      "925 sterling silver ball chain (bead chain), sold by weight, with custom lengths available.",
    images: images("chains", "ball-chain", 3),
    alt: "925 sterling silver ball chain",
  },
  {
    id: "snake-chain",
    category: "chains",
    title: "Snake Chain",
    description:
      "Smooth, flexible 925 sterling silver snake chain in round and flat profiles. Sold by weight.",
    images: images("chains", "snake-chain", 2),
    alt: "925 sterling silver snake chain",
  },
  {
    id: "curb-chain",
    category: "chains",
    title: "Curb Chain",
    description:
      "925 sterling silver curb chain with flattened, interlocking links. Sold by weight.",
    images: images("chains", "curb-chain", 6),
    alt: "925 sterling silver curb chain",
  },
  {
    id: "anchor-chain",
    category: "chains",
    title: "Anchor Chain",
    description:
      "925 sterling silver anchor chain (cable chain) with classic oval links. Sold by weight.",
    images: images("chains", "anchor-chain", 6),
    alt: "925 sterling silver anchor chain",
  },
  {
    id: "box-chain",
    category: "chains",
    title: "Box Chain",
    description:
      "925 sterling silver box chain with square, interlocking links, in several sizes. Sold by weight.",
    images: images("chains", "box-chain", 8),
    alt: "925 sterling silver box chain",
  },
  {
    id: "dev-shree-chain",
    category: "chains",
    title: "Dev Shree Chain",
    description:
      "Dev Shree chain in 925 sterling silver, with a braided-look link. Sold by weight.",
    images: images("chains", "dev-shree-chain", 2),
    alt: "925 sterling silver Dev Shree chain",
  },
  {
    id: "figaro-chain",
    category: "chains",
    title: "Figaro Chain",
    description:
      "925 sterling silver figaro chain for necklace and pendant makers. Sold by weight.",
    images: images("chains", "figaro-chain", 3),
    alt: "925 sterling silver figaro chain",
  },
  {
    id: "fox-chain",
    category: "chains",
    title: "Fox Chain",
    description:
      "925 sterling silver fox chain (foxtail chain) with a dense, woven link. Sold by weight.",
    images: images("chains", "fox-chain", 3),
    alt: "925 sterling silver fox chain",
  },
  {
    id: "gori-chain",
    category: "chains",
    title: "Gori Chain",
    description:
      "Gori chain in 925 sterling silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "gori-chain", 2),
    alt: "925 sterling silver Gori chain",
  },
  {
    id: "hardik-chain",
    category: "chains",
    title: "Hardik Chain",
    description:
      "Hardik chain in 925 sterling silver with large oval links. Sold by weight.",
    images: images("chains", "hardik-chain", 2),
    alt: "925 sterling silver Hardik chain with large oval links",
  },
  {
    id: "pndc-chain",
    category: "chains",
    title: "PNDC Chain",
    description:
      "PNDC chain in 925 sterling silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "pndc-chain", 2),
    alt: "925 sterling silver PNDC chain",
  },
  {
    id: "rassa-chain",
    category: "chains",
    title: "Rassa Chain",
    description:
      "Rassa chain (rope chain) in 925 sterling silver with a twisted link. Sold by weight.",
    images: images("chains", "rassa-chain", 2),
    alt: "925 sterling silver rassa rope chain",
  },
  {
    id: "s-chain",
    category: "chains",
    title: "S Chain",
    description:
      "S chain in 925 sterling silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "s-chain", 5),
    alt: "925 sterling silver S chain",
  },
  {
    id: "sachin-chain",
    category: "chains",
    title: "Sachin Chain",
    description:
      "Sachin chain in 925 sterling silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "sachin-chain", 2),
    alt: "925 sterling silver Sachin chain",
  },
  {
    id: "sitara-chain",
    category: "chains",
    title: "Sitara Chain",
    description:
      "Sitara chain in 925 sterling silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "sitara-chain", 4),
    alt: "925 sterling silver Sitara chain",
  },
  {
    id: "tb-gol-chain",
    category: "chains",
    title: "TB Gol Chain",
    description:
      "TB Gol chain in 925 sterling silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "tb-gol-chain", 4),
    alt: "925 sterling silver TB Gol chain",
  },
  // Not re-photographed in the 2026-12-18 batch: kept last until new photos arrive.
  {
    id: "mangal-sootra-chain",
    category: "chains",
    title: "Mangal Sootra Chain (MS Chain)",
    description:
      "925 sterling silver mangalsutra chain (MS chain) with black beads, for mangalsutra makers. Sold by weight.",
    images: images("chains", "mangal-sootra-chain", 2),
    alt: "925 sterling silver mangal sootra chain with black beads",
  },
  {
    id: "adjustable-chain",
    category: "chains",
    title: "Adjustable Chain",
    description:
      "925 sterling silver adjustable chain with a sliding bead closure, for an adjustable finished length.",
    images: images("chains", "adjustable-chain", 2),
    alt: "925 sterling silver adjustable chain with sliding bead closure",
  },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

/** Singular label shown above a product's title on cards and in the quick view. */
export const CATEGORY_LABEL: Record<ProductCategory, string> = {
  components: "Component",
  chains: "Silver chain",
};

/** One-line size summary for cards, e.g. "3mm · 4mm · 5mm". */
export function sizeSummary(product: Product): string {
  if (!product.variants?.length) return "Sizes on enquiry";
  return product.variants.map((variant) => variant.label).join(" · ");
}

/** Products in the given id order; unknown ids fail loudly so a typo is caught at build time. */
export function getProductsByIds(ids: readonly string[]): Product[] {
  return ids.map((id) => {
    const product = getProductById(id);
    if (!product) throw new Error(`Unknown product id: ${id}`);
    return product;
  });
}

/** URL of a product's own page, e.g. "/components/lobster-lock". */
export function productPath(product: Product): string {
  return `/${CATEGORY_META[product.category].slug}/${product.id}`;
}

/** Other products from the same category, for the "more products" row on a product page. */
export function getRelatedProducts(product: Product, limit: number): Product[] {
  return getProductsByCategory(product.category)
    .filter((other) => other.id !== product.id)
    .slice(0, limit);
}

export interface ProductGroup {
  heading: string;
  ids: readonly string[];
}

/**
 * Category-page groupings, so each category page links to every product page
 * under a heading buyers recognise. Every product id should appear once.
 */
export const CATEGORY_GROUPS: Record<ProductCategory, readonly ProductGroup[]> = {
  components: [
    { heading: "Silver beads and balls", ids: ["seamless-ball", "ashtpelu", "fourpehlu"] },
    { heading: "Locks and clasps", ids: ["lobster-lock", "spring-lock", "fish-lock"] },
    { heading: "Earring findings", ids: ["ear-post", "ear-push", "ear-hook-rawa-spring"] },
    { heading: "Caps, rings and wire", ids: ["rudraksh-cap", "jump-ring", "mogra-wire"] },
  ],
  chains: [
    {
      heading: "Classic chain styles",
      ids: [
        "ball-chain",
        "box-chain",
        "snake-chain",
        "curb-chain",
        "anchor-chain",
        "figaro-chain",
        "fox-chain",
        "rassa-chain",
      ],
    },
    { heading: "Mangalsutra and adjustable chain", ids: ["mangal-sootra-chain", "adjustable-chain"] },
    {
      heading: "Jaipur trade designs",
      ids: [
        "dev-shree-chain",
        "gori-chain",
        "hardik-chain",
        "pndc-chain",
        "s-chain",
        "sachin-chain",
        "sitara-chain",
        "tb-gol-chain",
      ],
    },
  ],
};

/** Looks up a product by id within one category, so /chains/lobster-lock is not a page. */
export function getProductInCategory(category: ProductCategory, id: string): Product | undefined {
  const product = getProductById(id);
  return product?.category === category ? product : undefined;
}

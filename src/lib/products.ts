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
  /**
   * Other names buyers search for. The first joins the title in the product
   * page heading and Google title; all are listed and searchable on the site.
   */
  alsoCalled?: [string, ...string[]];
  /** Kinds the item comes in, e.g. open and soldered jump rings. */
  types?: string[];
  variants?: ProductVariant[];
  /** Chains only: chains come in 90 purity unless purityVaries; set this if it also comes in 92.5 (925). */
  alsoIn925?: true;
  /** Purity changes with the stock available, so no figure is shown. */
  purityVaries?: true;
  /** Chains also made in a diamond cutting version, which comes in 92.5 (925) only. */
  hasDiamondCutting?: true;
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
        "Every component on this page is 925 sterling silver and is sold by weight. For seamless balls we list pieces per gram, so you can work out how many pieces a given weight gives you: 3mm balls, for example, come to 31-32 pieces per gram.",
        "We supply jewellery manufacturers, wholesalers, retailers and workshops across India. Send the item, size and quantity on WhatsApp and we reply with a quote.",
      ],
    },
  },
  chains: {
    name: "Silver Chain",
    slug: "chains",
    heading: "Silver Chain, Wholesale in 90 and 92.5 Purity",
    metaTitle: "Silver Chain Wholesale, 90 and 92.5 Purity",
    description:
      "Wholesale silver chain from Jaipur: ball, box, snake, curb, figaro, anchor, rope, mangalsutra and trade designs. Most in 90 purity, some also in 92.5.",
    guide: {
      heading: "Buying silver chain wholesale",
      paragraphs: [
        "Our chain designs come in 90 purity silver, except mangalsutra chain, where the purity depends on availability. Anchor, adjustable, ball, box, curb, Motia, rassa and Sitara chain are also available in 92.5 (925 sterling). The diamond cutting versions of anchor and curb chain come in 92.5 only. Tell us which purity you need when you order. All chain is sold by weight. Alongside the classic styles (ball, box, snake, curb, anchor, figaro, fox and rope chain) we stock designs known in the Jaipur trade by their market names, such as Sitara, Gori and Hardik chain.",
        "We supply jewellery manufacturers, wholesalers, retailers and workshops across India. Send the design, size and weight you need on WhatsApp and we reply with a quote.",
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
    alsoCalled: ["Silver Beads", "Silver Balls"],
    description:
      "925 sterling silver seamless balls with a through-hole, for stringing, chain making and jewellery assembly. Sold by weight.",
    variants: [
      { label: "3mm", spec: "31-32 pcs per gram" },
      { label: "4mm", spec: "10 pcs per gram" },
      { label: "5mm", spec: "5 pcs per gram" },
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
    alsoCalled: ["Earring Hooks", "Ear Wires"],
    description:
      "925 sterling silver ear hooks (fish-hook ear wires) with a rawa or spring coil detail, for drop and dangle earrings.",
    variants: [{ label: "Standard size", spec: "One size only" }],
    images: images("components", "ear-hook-rawa-spring", 3),
    alt: "925 sterling silver ear hooks with spring coil detail",
  },
  {
    id: "ear-push",
    category: "components",
    title: "Ear Push",
    alsoCalled: ["Earring Backs", "Earring Stoppers"],
    description:
      "925 sterling silver ear push backs (earring backs, butterfly clutches) that hold ear posts in place.",
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "ear-push", 4),
    alt: "925 sterling silver earring backs",
  },
  {
    id: "bombay-screw",
    category: "components",
    title: "Bombay Screw",
    description:
      "925 sterling silver Bombay screws: threaded ear posts with a screw-on back and clear disc, for stud earrings.",
    variants: [{ label: "5mm – 9.5mm", spec: "In 0.5mm steps" }],
    images: images("components", "bombay-screw", 3),
    alt: "925 sterling silver Bombay screw ear posts with screw-on backs",
  },
  {
    id: "mogra-wire",
    category: "components",
    title: "Mogra Wire (Dot Wire)",
    description:
      "925 sterling silver mogra wire: cut wire with a ball end, sold in bundles for mogra flower jewellery.",
    variants: [{ label: "28 gauge" }, { label: "30 gauge" }],
    images: images("components", "mogra-wire", 2),
    alt: "925 sterling silver mogra wire bundles",
  },
  {
    id: "silver-wire",
    category: "components",
    title: "Silver Wire",
    description:
      "925 sterling silver wire in coils, for jewellery making. Sold by weight.",
    variants: [{ label: "20 – 30 gauge", spec: "20, 22, 24, 26, 28 and 30" }],
    images: images("components", "silver-wire", 2),
    alt: "925 sterling silver wire coils",
  },
  {
    id: "rudraksh-cap",
    category: "components",
    title: "Rudraksha Cap",
    description:
      "925 sterling silver rudraksha caps: flower-shaped bead caps that sit over rudraksha beads.",
    types: ["Simple", "Jaali Wala"],
    variants: [{ label: "4mm – 8mm" }],
    images: images("components", "rudraksh-cap", 4),
    alt: "925 sterling silver flower-shaped rudraksha caps",
  },
  {
    id: "jump-ring",
    category: "components",
    title: "Jump Ring",
    description:
      "925 sterling silver jump rings, open or soldered, for linking chain, clasps and findings.",
    types: ["Open", "Soldered"],
    variants: [{ label: "4mm" }, { label: "5mm" }, { label: "6mm" }],
    images: images("components", "jump-ring", 2),
    alt: "925 sterling silver jump rings",
  },
  {
    id: "ashtpelu",
    category: "components",
    title: "Ashtpelu",
    alsoCalled: ["Ashtapailu"],
    description:
      "Ashtpelu: faceted, octagonal-cut 925 sterling silver beads for stringing and bead jewellery.",
    variants: [{ label: "2mm – 4mm" }],
    images: images("components", "ashtpelu", 2),
    alt: "925 sterling silver faceted octagonal ashtpelu beads",
  },
  {
    id: "fourpehlu",
    category: "components",
    title: "Fourpehlu",
    description:
      "Fourpehlu: four-sided cut 925 sterling silver beads for stringing and bead jewellery.",
    variants: [{ label: "2mm – 4mm" }],
    images: images("components", "fourpehlu", 2),
    alt: "925 sterling silver four-sided fourpehlu beads",
  },
  {
    id: "fish-lock",
    category: "components",
    title: "Fish Lock (Imported)",
    description:
      "Imported fish lock clasps in 925 sterling silver, for finishing chains and necklaces.",
    variants: [{ label: "8mm" }, { label: "10mm" }, { label: "12mm" }],
    images: images("components", "fish-lock", 3),
    alt: "925 sterling silver imported fish lock clasps",
  },
  {
    id: "lobster-lock",
    category: "components",
    title: "Lobster Lock",
    alsoCalled: ["Lobster Clasp", "Lobster Claw Clasp"],
    description:
      "925 sterling silver lobster locks (lobster claw clasps) for finishing chains, necklaces and bracelets.",
    variants: [{ label: "8mm" }, { label: "10mm" }, { label: "12mm" }],
    images: images("components", "lobster-lock", 3),
    alt: "925 sterling silver lobster lock clasps",
  },
  {
    id: "spring-lock",
    category: "components",
    title: "Spring Lock",
    alsoCalled: ["Spring Ring Clasp"],
    description:
      "925 sterling silver spring locks (spring ring clasps) for finishing chains and bracelets.",
    variants: [{ label: "5mm" }, { label: "5.5mm" }, { label: "6mm" }, { label: "7mm" }],
    images: images("components", "spring-lock", 4),
    alt: "925 sterling silver spring ring clasps",
  },

  // ---- Silver Chain ----
  {
    id: "ball-chain",
    category: "chains",
    alsoIn925: true,
    title: "Ball Chain",
    description:
      "Silver ball chain (bead chain), sold by weight, with custom lengths available.",
    variants: [
      { label: "4mm", spec: "Ball size" },
      { label: "5mm", spec: "Ball size" },
      { label: "6mm", spec: "Ball size" },
      { label: "7mm", spec: "Ball size" },
    ],
    images: images("chains", "ball-chain", 3),
    alt: "Silver ball chain",
  },
  {
    id: "mangal-sootra-chain",
    category: "chains",
    purityVaries: true,
    title: "Mangalsutra Chain (MS Chain)",
    alsoCalled: ["Black Beads Chain", "Mangal Sootra Chain"],
    description:
      "Silver mangalsutra chain (MS chain) with black beads, for mangalsutra makers. Purity depends on availability. Sold by weight.",
    variants: [
      { label: "2mm", spec: "Black stone size" },
      { label: "2.3mm", spec: "Black stone size" },
      { label: "2.7mm", spec: "Black stone size" },
      { label: "3mm", spec: "Black stone size" },
    ],
    images: images("chains", "mangal-sootra-chain", 2),
    alt: "Silver mangalsutra chain with black beads",
  },
  {
    id: "adjustable-chain",
    category: "chains",
    alsoIn925: true,
    title: "Adjustable Chain",
    alsoCalled: ["Extension Chain", "Extender Chain"],
    description:
      "Silver adjustable chain (extension chain) with round links, for an adjustable finished length. Sold by weight.",
    images: images("chains", "adjustable-chain", 2),
    alt: "Silver adjustable extension chain with round links",
  },
  {
    id: "snake-chain",
    category: "chains",
    title: "Snake Chain",
    description:
      "Smooth, flexible silver snake chain in round and flat profiles. Sold by weight.",
    types: ["Round", "Flat"],
    images: images("chains", "snake-chain", 2),
    alt: "Silver snake chain",
  },
  {
    id: "curb-chain",
    category: "chains",
    alsoIn925: true,
    hasDiamondCutting: true,
    title: "Curb Chain (Also in Diamond Cutting)",
    description:
      "Silver curb chain with flattened, interlocking links. Also comes in a diamond cutting version. Sold by weight.",
    images: images("chains", "curb-chain", 6),
    alt: "Silver curb chain",
  },
  {
    id: "anchor-chain",
    category: "chains",
    alsoIn925: true,
    hasDiamondCutting: true,
    title: "Anchor Chain (Also in Diamond Cutting)",
    description:
      "Silver anchor chain (cable chain) with classic oval links. Also comes in a diamond cutting version. Sold by weight.",
    images: images("chains", "anchor-chain", 6),
    alt: "Silver anchor chain",
  },
  {
    id: "box-chain",
    category: "chains",
    alsoIn925: true,
    title: "Box Chain",
    description:
      "Silver box chain with square, interlocking links. Sold by weight.",
    images: images("chains", "box-chain", 8),
    alt: "Silver box chain",
  },
  {
    id: "dev-shree-chain",
    category: "chains",
    title: "Dev Shree Chain",
    description:
      "Dev Shree chain in silver, with a braided-look link. Sold by weight.",
    images: images("chains", "dev-shree-chain", 2),
    alt: "Silver Dev Shree chain",
  },
  {
    id: "figaro-chain",
    category: "chains",
    title: "Figaro Chain",
    description:
      "Silver figaro chain for necklace and pendant makers. Sold by weight.",
    images: images("chains", "figaro-chain", 3),
    alt: "Silver figaro chain",
  },
  {
    id: "fox-chain",
    category: "chains",
    title: "Fox Chain",
    description:
      "Silver fox chain (foxtail chain) with a dense, woven link. Sold by weight.",
    images: images("chains", "fox-chain", 3),
    alt: "Silver fox chain",
  },
  {
    id: "gori-chain",
    category: "chains",
    title: "Gori Chain",
    description:
      "Gori chain in silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "gori-chain", 2),
    alt: "Silver Gori chain",
  },
  {
    id: "hardik-chain",
    category: "chains",
    title: "Hardik Chain",
    description:
      "Hardik chain in silver with large oval links. Sold by weight.",
    images: images("chains", "hardik-chain", 2),
    alt: "Silver Hardik chain with large oval links",
  },
  {
    id: "pndc-chain",
    category: "chains",
    title: "PNDC Chain",
    description:
      "PNDC chain in silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "pndc-chain", 2),
    alt: "Silver PNDC chain",
  },
  {
    id: "rassa-chain",
    category: "chains",
    alsoIn925: true,
    title: "Rassa Chain",
    alsoCalled: ["Rope Chain"],
    description:
      "Rassa chain (rope chain) in silver with a twisted link. Sold by weight.",
    images: images("chains", "rassa-chain", 2),
    alt: "Silver rassa rope chain",
  },
  {
    id: "s-chain",
    category: "chains",
    title: "S Chain",
    description:
      "S chain in silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "s-chain", 5),
    alt: "Silver S chain",
  },
  {
    id: "sachin-chain",
    category: "chains",
    title: "Sachin Chain",
    description:
      "Sachin chain in silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "sachin-chain", 2),
    alt: "Silver Sachin chain",
  },
  {
    id: "sitara-chain",
    category: "chains",
    alsoIn925: true,
    title: "Sitara Chain",
    description:
      "Sitara chain in silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "sitara-chain", 4),
    alt: "Silver Sitara chain",
  },
  {
    id: "tb-gol-chain",
    category: "chains",
    title: "TB Gol Chain",
    description:
      "TB Gol chain in silver, sold by weight to jewellers and wholesalers.",
    images: images("chains", "tb-gol-chain", 4),
    alt: "Silver TB Gol chain",
  },
  {
    id: "motia-chain",
    category: "chains",
    alsoIn925: true,
    title: "Motia Chain",
    description:
      "Motia chain in silver with small round links. Sold by weight.",
    images: images("chains", "motia-chain", 2),
    alt: "Silver Motia chain with small round links",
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

/** Purity line shown with each product, on the site and in the PDF catalogue. */
export function productPurity(product: Product): string {
  if (product.category === "components") return "925 sterling silver";
  if (product.purityVaries) return "Purity depends on availability";
  if (product.hasDiamondCutting) {
    return "90 and 92.5 (925) purity, diamond cutting in 92.5 only";
  }
  return product.alsoIn925 ? "Available in 90 and 92.5 (925) purity" : "90 purity";
}

/**
 * Title plus the name buyers search for, e.g. "Ear Push (Earring Backs)".
 * Replaces any bracketed note already in the title, so there is only one.
 */
export function productHeading(product: Product): string {
  if (!product.alsoCalled) return product.title;
  return `${product.title.replace(/ \(.*\)$/, "")} (${product.alsoCalled[0]})`;
}

/** Whether a catalogue search matches the product's title or another name for it. */
export function matchesSearch(product: Product, search: string): boolean {
  const term = search.trim().toLowerCase();
  return [product.title, ...(product.alsoCalled ?? [])].some((name) =>
    name.toLowerCase().includes(term)
  );
}

/** One-line size summary for cards, e.g. "3mm · 4mm · 5mm". */
export function sizeSummary(product: Product): string {
  if (!product.variants?.length) return "Sizes on enquiry";
  return product.variants.map((variant) => variant.label).join(" · ");
}

/**
 * Larger sizes can be made on order for anything measured in mm. Wire is left
 * out because a larger gauge number means a thinner wire.
 */
export function hasLargerSizesOnOrder(product: Product): boolean {
  return product.variants?.some((variant) => variant.label.endsWith("mm")) ?? false;
}

export const LARGER_SIZES_NOTE = "Larger sizes available on order.";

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
    { heading: "Earring findings", ids: ["ear-post", "ear-push", "ear-hook-rawa-spring", "bombay-screw"] },
    { heading: "Caps, rings and wire", ids: ["rudraksh-cap", "jump-ring", "mogra-wire", "silver-wire"] },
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
        "motia-chain",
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

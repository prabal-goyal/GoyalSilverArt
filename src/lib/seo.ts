import type { Metadata } from "next";

import { type Product, productHeading, productPath, sizeSummary } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

/** 1200x630 link-preview image (WhatsApp, social), shared by every route. */
export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: 925 silver findings and silver chain, wholesale from Jaipur`,
};

/** Google cuts descriptions off at roughly this many characters. */
const MAX_DESCRIPTION_LENGTH = 160;

interface PageMetadataInput {
  title: string;
  description: string;
  /** Route path, e.g. "/about" — used to build the canonical URL and OG url. */
  path: string;
}

/**
 * Builds title/description plus matching OpenGraph + Twitter card metadata
 * for a route. Next.js doesn't derive openGraph/twitter fields from the
 * plain title/description automatically, so routes that skip this end up
 * with generic link previews — worth getting right here since WhatsApp
 * (this business's primary channel) renders OG previews when links are
 * shared in chat.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogTitle = `${title} · ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage.url],
    },
  };
}

/**
 * Title and description for a product page, worded the way buyers search
 * ("925 silver lobster lock wholesale"). Sizes are only mentioned when known.
 */
export function productPageMetadata(product: Product): Metadata {
  const sizes = product.variants?.length ? ` Sizes: ${sizeSummary(product)}.` : "";
  const base = `${product.description}${sizes}`;
  const withTail = `${base} Wholesale from Jaipur.`;
  // "Silver Wire" already starts with the word the title adds.
  const name = productHeading(product).replace(/^Silver /, "");
  return pageMetadata({
    // Chains are mostly 90 purity and only some also come in 925, so only components carry "925" in the title.
    title: `${product.category === "components" ? "925 " : ""}Silver ${name} Wholesale`,
    description: withTail.length <= MAX_DESCRIPTION_LENGTH ? withTail : base,
    path: productPath(product),
  });
}

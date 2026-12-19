import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

/** 1200x630 link-preview image (WhatsApp, social), shared by every route. */
export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: 925 silver findings and chains, wholesale from Jaipur`,
};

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

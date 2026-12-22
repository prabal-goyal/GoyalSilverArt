import type { MetadataRoute } from "next";

import { productPath, products } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

// No lastModified, changeFrequency or priority: Google ignores the last two,
// and a lastModified that is always the build time teaches it to ignore that too.
export default function sitemap(): MetadataRoute.Sitemap {
  // Each product page lists its own photos as sitemap images, which is how
  // they get found in Google Images ("silver lobster lock" and so on).
  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}${productPath(product)}`,
    images: product.images.map((image) => `${siteConfig.url}${image}`),
  }));

  return [
    { url: siteConfig.url },
    { url: `${siteConfig.url}/components` },
    { url: `${siteConfig.url}/chains` },
    ...productPages,
    { url: `${siteConfig.url}/how-to-order` },
    { url: `${siteConfig.url}/about` },
    { url: `${siteConfig.url}/contact` },
  ];
}

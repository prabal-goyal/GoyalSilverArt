import type { MetadataRoute } from "next";

import { getProductsByCategory, type ProductCategory } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

// Product detail is a modal on the category pages, not its own route, so the
// category pages carry their products' photos as sitemap images: that is how
// those photos get found in Google Images ("silver lobster lock" and so on).
function categoryImages(category: ProductCategory): string[] {
  return getProductsByCategory(category).flatMap((product) =>
    product.images.map((image) => `${siteConfig.url}${image}`)
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteConfig.url, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${siteConfig.url}/components`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: categoryImages("components"),
    },
    {
      url: `${siteConfig.url}/chains`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: categoryImages("chains"),
    },
    { url: `${siteConfig.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}

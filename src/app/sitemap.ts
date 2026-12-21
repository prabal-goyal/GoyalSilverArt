import type { MetadataRoute } from "next";

import { productPath, products } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Each product page lists its own photos as sitemap images, which is how
  // they get found in Google Images ("silver lobster lock" and so on).
  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}${productPath(product)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    images: product.images.map((image) => `${siteConfig.url}${image}`),
  }));

  return [
    { url: siteConfig.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/components`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/chains`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...productPages,
    { url: `${siteConfig.url}/how-to-order`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}

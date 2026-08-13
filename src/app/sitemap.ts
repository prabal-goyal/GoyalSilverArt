import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site-config";

// Static route list, kept in sync by hand — product detail is a modal on
// the category pages, not its own route, so there's nothing to generate
// here beyond these five.
const routes = ["", "/components", "/chains", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));
}

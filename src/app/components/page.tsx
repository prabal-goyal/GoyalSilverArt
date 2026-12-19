import type { Metadata } from "next";

import { CategoryPage } from "@/components/category-page";
import { CATEGORY_META } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: CATEGORY_META.components.metaTitle,
  description: CATEGORY_META.components.description,
  path: "/components",
});

export default function Page() {
  return <CategoryPage category="components" />;
}

import type { Metadata } from "next";

import { CategoryPage } from "@/components/category-page";
import { CATEGORY_META } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: CATEGORY_META.chains.metaTitle,
  description: CATEGORY_META.chains.description,
  path: "/chains",
});

export default function Page() {
  return <CategoryPage category="chains" />;
}

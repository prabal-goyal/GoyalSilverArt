import type { Metadata } from "next";

import { ProductGrid } from "@/components/product-grid";
import { CATEGORY_META, getProductsByCategory } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: CATEGORY_META.components.name,
  description: CATEGORY_META.components.description,
  path: "/components",
});

export default function ComponentsPage() {
  const products = getProductsByCategory("components");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
        {products.length} products
      </p>
      <h1 className="mt-2 font-heading text-2xl font-semibold tracking-tight">
        {CATEGORY_META.components.name}
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {CATEGORY_META.components.description}
      </p>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

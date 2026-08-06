"use client";

import { useState } from "react";

import { ProductCard } from "@/components/product-card";
import { ProductLightbox } from "@/components/product-lightbox";
import type { Product } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={setSelected} />
        ))}
      </div>
      <ProductLightbox
        product={selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
    </>
  );
}

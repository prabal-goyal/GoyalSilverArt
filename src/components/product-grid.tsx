"use client";

import { useState } from "react";

import { ProductCard } from "@/components/product-card";
import { ProductLightbox } from "@/components/product-lightbox";
import type { Product } from "@/lib/products";
import { setPageScrollLocked } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

interface ProductGridProps {
  products: Product[];
  /** Ids to hide (catalogue filtering) while keeping every card mounted. */
  hiddenIds?: ReadonlySet<string>;
  /** Short featured row: fixed four columns on desktop, and no #id anchors (the full grid owns those). */
  featured?: boolean;
}

export function ProductGrid({ products, hiddenIds, featured }: ProductGridProps) {
  const [selected, setSelected] = useState<Product | null>(null);

  function select(product: Product | null) {
    setSelected(product);
    setPageScrollLocked(product !== null);
  }

  return (
    <>
      <div
        className={cn(
          "grid gap-5 max-[560px]:grid-cols-2 max-[560px]:gap-3",
          featured
            ? "grid-cols-2 min-[901px]:grid-cols-4"
            : "grid-cols-[repeat(auto-fill,minmax(230px,1fr))]"
        )}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={select}
            hidden={hiddenIds?.has(product.id)}
            anchor={!featured}
          />
        ))}
      </div>
      <ProductLightbox
        product={selected}
        onOpenChange={(open) => {
          if (!open) select(null);
        }}
      />
    </>
  );
}

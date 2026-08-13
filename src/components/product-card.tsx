import Image from "next/image";

import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const coverImage = product.images[0];

  return (
    <button
      type="button"
      onClick={() => {
        onSelect(product);
      }}
      className="group flex flex-col overflow-hidden rounded-lg border text-left transition-colors hover:bg-muted/50"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={product.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <ProductImagePlaceholder className="absolute inset-0" />
        )}
      </div>
      <div className="border-t border-border p-3">
        <h3 className="font-heading text-sm font-semibold">{product.title}</h3>
        {product.variants && product.variants.length > 0 && (
          <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
            {product.variants.map((variant) => variant.label).join(" · ")}
          </p>
        )}
      </div>
    </button>
  );
}

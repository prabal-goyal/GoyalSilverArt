"use client";

import { useState } from "react";
import Image from "next/image";

import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  product: Product;
  /** `sizes` for the main photo, matching the width it is shown at. */
  sizes: string;
  /** Preload the main photo: set on product pages, where it is the largest element. */
  preload?: boolean;
}

/** Main product photo with clickable thumbnails, shared by the quick view and product pages. */
export function ProductGallery({ product, sizes, preload }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);
  const image = product.images[activeImage];

  return (
    <>
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-card">
        {image ? (
          <Image
            src={image}
            alt={product.alt}
            fill
            sizes={sizes}
            preload={preload && activeImage === 0}
            className="object-cover"
          />
        ) : (
          <ProductImagePlaceholder className="absolute inset-0" />
        )}
      </div>
      {product.images.length > 1 && (
        <div className="flex flex-wrap gap-2.5">
          {product.images.map((thumb, index) => (
            <button
              key={thumb}
              type="button"
              aria-label={`View photo ${(index + 1).toString()} of ${product.title}`}
              aria-pressed={index === activeImage}
              onClick={() => {
                setActiveImage(index);
              }}
              className={cn(
                "relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-sm border-2 bg-card",
                index === activeImage ? "border-ruby" : "border-border"
              )}
            >
              <Image src={thumb} alt="" fill sizes="4rem" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

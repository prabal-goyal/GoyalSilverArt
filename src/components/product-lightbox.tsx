"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

interface ProductLightboxProps {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
}

export function ProductLightbox({ product, onOpenChange }: ProductLightboxProps) {
  return (
    <Dialog open={product !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md sm:max-w-md">
        {/* Keyed by product id so switching products remounts this with
            fresh state (activeImage resets to 0) instead of needing an
            effect to sync it. */}
        {product && <ProductLightboxBody key={product.id} product={product} />}
      </DialogContent>
    </Dialog>
  );
}

function ProductLightboxBody({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const image = product.images[activeImage];

  return (
    <>
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
        {image ? (
          <Image
            src={image}
            alt={product.alt}
            fill
            sizes="(min-width: 640px) 28rem, 100vw"
            className="object-cover"
          />
        ) : (
          <ProductImagePlaceholder className="absolute inset-0" />
        )}
      </div>

      {product.images.length > 1 && (
        <div className="flex flex-wrap gap-2">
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
                "relative size-14 shrink-0 overflow-hidden rounded-md ring-2 ring-transparent",
                index === activeImage && "ring-ring"
              )}
            >
              <Image src={thumb} alt="" fill sizes="3.5rem" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <DialogHeader>
        <DialogTitle className="text-lg">{product.title}</DialogTitle>
        <DialogDescription>{product.description}</DialogDescription>
      </DialogHeader>

      {product.variants && product.variants.length > 0 && (
        <div className="border-t border-border pt-3">
          <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
            Specifications
          </p>
          <dl className="mt-2 flex flex-col gap-1 text-sm">
            {product.variants.map((variant) => (
              <div key={variant.label} className="flex justify-between gap-4">
                <dt className="font-mono tabular-nums font-medium">{variant.label}</dt>
                {variant.spec && (
                  <dd className="text-right font-mono text-xs tabular-nums text-muted-foreground">
                    {variant.spec}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row">
        <WhatsappCtaButton
          className="flex-1"
          message={`Hi, I'm interested in ${product.title}. Could you share more details?`}
        />
        <Link
          href={`/contact?product=${product.id}`}
          className="flex flex-1 items-center justify-center rounded-lg border px-3 text-sm font-medium hover:bg-muted"
        >
          Enquire
        </Link>
      </div>
    </>
  );
}

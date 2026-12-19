"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PhoneIcon } from "lucide-react";

import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { CATEGORY_LABEL, type Product } from "@/lib/products";
import { productWhatsappMessage, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface ProductLightboxProps {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
}

export function ProductLightbox({ product, onOpenChange }: ProductLightboxProps) {
  return (
    <Dialog open={product !== null} onOpenChange={onOpenChange}>
      <DialogContent
        data-lenis-prevent
        className="grid max-h-[calc(100dvh-28px)] w-[min(940px,calc(100%-28px))] max-w-none grid-cols-1 gap-0 overflow-auto rounded-xl p-0 text-base sm:max-w-none min-[761px]:grid-cols-2 min-[761px]:overflow-hidden"
      >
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
  const [mainPhone] = siteConfig.phones;

  return (
    <>
      <div className="flex flex-col gap-3 border-b bg-muted p-5 min-[761px]:border-r min-[761px]:border-b-0">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-card">
          {image ? (
            <Image
              src={image}
              alt={product.alt}
              fill
              sizes="(min-width: 761px) 450px, 100vw"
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
      </div>

      <div className="p-6 min-[761px]:overflow-auto min-[761px]:px-8.5 min-[761px]:pt-11 min-[761px]:pb-8.5">
        <p className="text-sm font-medium text-ruby">
          {CATEGORY_LABEL[product.category]} · 925 sterling silver
        </p>
        <DialogTitle className="mt-2 mb-3.5 font-serif text-4xl leading-[1.12] font-semibold">
          {product.title}
        </DialogTitle>
        <DialogDescription className="text-base text-muted-foreground">
          {product.description}
        </DialogDescription>

        <table className="my-5.5 w-full border-collapse text-[15px]">
          <tbody>
            {product.variants && product.variants.length > 0 ? (
              product.variants.map((variant) => (
                <tr key={variant.label} className="border-b">
                  <th scope="row" className="w-[38%] py-2.75 pr-3 text-left align-top font-semibold">
                    {variant.label}
                  </th>
                  <td className="py-2.75 text-muted-foreground">
                    {variant.spec ?? "Ask for weight per piece"}
                  </td>
                </tr>
              ))
            ) : (
              <tr className="border-b">
                <th scope="row" className="w-[38%] py-2.75 text-left font-semibold">
                  Sizes
                </th>
                <td className="py-2.75 text-muted-foreground">Shared on enquiry</td>
              </tr>
            )}
          </tbody>
        </table>

        <p className="rounded-xl bg-ruby-soft px-4 py-3.5 text-[14.5px] text-[#5a1a2c]">
          Priced by weight. Send the size and quantity you need and we reply with a quote.
        </p>

        <div className="mt-5.5 flex flex-wrap gap-2.5">
          <WhatsappCtaButton
            size="lg"
            label="Enquire on WhatsApp"
            message={productWhatsappMessage(product.title)}
          />
          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            render={<Link href={`tel:${mainPhone.e164}`} />}
          >
            <PhoneIcon data-icon="inline-start" />
            Call {mainPhone.display}
          </Button>
        </div>
      </div>
    </>
  );
}

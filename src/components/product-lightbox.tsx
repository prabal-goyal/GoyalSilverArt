"use client";

import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "lucide-react";

import { ProductGallery } from "@/components/product-gallery";
import { ProductSpecTable } from "@/components/product-spec-table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { CATEGORY_LABEL, type Product, productPath, productPurity } from "@/lib/products";
import { productWhatsappMessage, siteConfig } from "@/lib/site-config";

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
        {/* Keyed by product id so switching products remounts the gallery
            with fresh state (first photo active) instead of needing an
            effect to sync it. */}
        {product && <ProductLightboxBody key={product.id} product={product} onOpenChange={onOpenChange} />}
      </DialogContent>
    </Dialog>
  );
}

interface ProductLightboxBodyProps {
  product: Product;
  onOpenChange: (open: boolean) => void;
}

function ProductLightboxBody({ product, onOpenChange }: ProductLightboxBodyProps) {
  const [mainPhone] = siteConfig.phones;

  return (
    <>
      <div className="flex flex-col gap-3 border-b bg-muted p-5 min-[761px]:border-r min-[761px]:border-b-0">
        <ProductGallery product={product} sizes="(min-width: 761px) 450px, 100vw" />
      </div>

      <div className="p-6 min-[761px]:overflow-auto min-[761px]:px-8.5 min-[761px]:pt-11 min-[761px]:pb-8.5">
        <p className="text-sm font-medium text-ruby">
          {CATEGORY_LABEL[product.category]} · {productPurity(product)}
        </p>
        <DialogTitle className="mt-2 mb-3.5 font-serif text-[28px] leading-[1.15] font-medium">
          {product.title}
        </DialogTitle>
        <DialogDescription className="text-base text-muted-foreground">
          {product.description}
        </DialogDescription>

        <ProductSpecTable product={product} />

        <p className="rounded-xl bg-ruby-soft px-4 py-3.5 text-[14.5px] text-[#5a1a2c]">
          Priced by weight. Send the size and quantity you need and we reply with a quote.
        </p>

        <div className="mt-5.5 flex gap-2.5">
          <WhatsappCtaButton
            size="lg"
            label="WhatsApp us"
            className="flex-auto px-3"
            message={productWhatsappMessage(product.title)}
          />
          <Button
            variant="outline"
            size="lg"
            className="flex-auto px-3"
            nativeButton={false}
            render={<Link href={`tel:${mainPhone.e164}`} aria-label={`Call ${mainPhone.display}`} />}
          >
            <PhoneIcon data-icon="inline-start" />
            {/* No room for the number beside WhatsApp on a phone, where tapping dials it anyway. */}
            Call<span className="max-[480px]:hidden">{mainPhone.display}</span>
          </Button>
        </div>

        <Link
          href={productPath(product)}
          onClick={() => {
            // Close first: closing is what resumes page scrolling, and the
            // grid that owns this dialog unmounts when the page changes.
            onOpenChange(false);
          }}
          className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ruby underline-offset-4 hover:underline"
        >
          View full product details
          <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </>
  );
}

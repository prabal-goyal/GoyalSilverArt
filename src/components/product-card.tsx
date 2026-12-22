import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { WhatsappIcon } from "@/components/icons";
import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { CATEGORY_LABEL, type Product, productPath, sizeSummary } from "@/lib/products";
import { productWhatsappMessage, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  /** Hides the card without unmounting it (catalogue filtering). */
  hidden?: boolean;
  /** Sets id={product.id} so "#lobster-lock" links land here. Only one card per id on a page. */
  anchor?: boolean;
}

export function ProductCard({ product, onSelect, hidden, anchor = true }: ProductCardProps) {
  const [cover, second] = product.images;

  return (
    <article
      id={anchor ? product.id : undefined}
      hidden={hidden}
      className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-xl border bg-card transition-colors duration-300 hover:border-foreground/60"
    >
      {/* A real link to the product page, so search engines and new-tab
          clicks reach it; a plain click opens the quick view instead. */}
      <Link
        href={productPath(product)}
        aria-label={product.title}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
          }
          event.preventDefault();
          onSelect(product);
        }}
        className="block flex-1 cursor-pointer text-left outline-none focus-visible:rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ruby"
      >
        <span className="relative block aspect-square overflow-hidden border-b bg-muted">
          {cover ? (
            <Image
              src={cover}
              alt={product.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 560px) 33vw, 50vw"
              className={cn(
                "object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
                second && "group-hover:scale-105 group-hover:opacity-0"
              )}
            />
          ) : (
            <ProductImagePlaceholder className="absolute inset-0" />
          )}
          {second ? (
            <Image
              src={second}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 560px) 33vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          ) : null}
          <span className="absolute bottom-3 left-3 rounded-sm bg-foreground/85 px-2 py-1 text-[11px] font-semibold tracking-[0.1em] text-background uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-[560px]:hidden">
            Quick view
          </span>
        </span>
        <span className="block px-4 pt-3.5 pb-3 max-[560px]:px-3 max-[560px]:pt-3 max-[560px]:pb-2.5">
          <span className="block text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            {CATEGORY_LABEL[product.category]}
          </span>
          <h3 className="mt-1 mb-1.5 text-[17px] leading-snug max-[560px]:text-[15.5px]">
            {product.title}
          </h3>
          <span
            className={cn(
              "block text-muted-foreground",
              product.variants?.length
                ? "font-mono text-[12.5px] max-[560px]:text-[11.5px]"
                : "text-[13px] max-[560px]:text-[12px]"
            )}
          >
            {/* Each size stays in one piece, with its dot, when the line wraps. */}
            {product.variants?.length
              ? product.variants.map((variant, index, all) => (
                  <Fragment key={variant.label}>
                    <span className="whitespace-nowrap">
                      {variant.label}
                      {index < all.length - 1 && " ·"}
                    </span>{" "}
                  </Fragment>
                ))
              : sizeSummary(product)}
          </span>
        </span>
      </Link>
      <Link
        href={whatsappLink(productWhatsappMessage(product.title))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire about ${product.title} on WhatsApp`}
        className="flex items-center justify-between border-t px-4 py-2.5 text-[13px] font-semibold text-ruby transition-colors hover:bg-ruby hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ruby max-[560px]:px-3"
      >
        <span className="inline-flex items-center gap-1.5">
          <WhatsappIcon className="size-3.5" />
          Enquire<span className="max-[560px]:hidden"> on WhatsApp</span>
        </span>
        <ArrowRightIcon aria-hidden="true" className="size-3.5" />
      </Link>
    </article>
  );
}

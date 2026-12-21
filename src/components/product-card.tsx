import Image from "next/image";
import Link from "next/link";

import { WhatsappIcon } from "@/components/icons";
import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { buttonVariants } from "@/components/ui/button";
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
      className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-soft"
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
          <span className="absolute top-3 right-3 -translate-y-1 rounded-sm border bg-card px-2.5 py-1 text-[12.5px] font-semibold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-[560px]:hidden">
            Quick view
          </span>
        </span>
        <span className="block px-4 pt-4 pb-3 max-[560px]:px-3 max-[560px]:pt-3 max-[560px]:pb-2.5">
          <span className="block text-[13px] font-medium text-ruby">
            {CATEGORY_LABEL[product.category]}
          </span>
          <h3 className="my-1 text-xl leading-tight max-[560px]:text-[17px]">{product.title}</h3>
          <span className="block text-sm text-muted-foreground max-[560px]:text-[13px]">
            {sizeSummary(product)}
          </span>
        </span>
      </Link>
      <Link
        href={whatsappLink(productWhatsappMessage(product.title))}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "mx-4 mt-1 mb-4 max-[560px]:mx-3 max-[560px]:mb-3 max-[560px]:px-2"
        )}
      >
        <WhatsappIcon />
        <span>
          Enquire<span className="max-[560px]:hidden"> on WhatsApp</span>
        </span>
      </Link>
    </article>
  );
}

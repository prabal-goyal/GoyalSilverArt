import Link from "next/link";
import { PhoneIcon } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PdfCatalogueBanner } from "@/components/home/catalogue-section";
import { ProductGallery } from "@/components/product-gallery";
import { ProductGrid } from "@/components/product-grid";
import { ProductSpecTable } from "@/components/product-spec-table";
import { SectionHeading, Wrap } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import {
  CATEGORY_LABEL,
  CATEGORY_PURITY,
  CATEGORY_META,
  type Product,
  getRelatedProducts,
  productPath,
} from "@/lib/products";
import { productWhatsappMessage, siteConfig } from "@/lib/site-config";

const RELATED_PRODUCT_COUNT = 4;

/** Full page for one product: photos, sizes, how to order, and more from the same category. */
export function ProductPage({ product }: { product: Product }) {
  const meta = CATEGORY_META[product.category];
  const related = getRelatedProducts(product, RELATED_PRODUCT_COUNT);
  const [mainPhone] = siteConfig.phones;

  return (
    <section className="pt-32 pb-[clamp(72px,9vw,120px)]">
      <Wrap>
        <Breadcrumbs
          trail={[
            [meta.name, `/${meta.slug}`],
            [product.title, productPath(product)],
          ]}
        />

        <div className="grid items-start gap-10 min-[861px]:grid-cols-2 min-[861px]:gap-14">
          <div className="flex flex-col gap-3 rounded-xl border bg-muted p-5">
            <ProductGallery
              product={product}
              sizes="(min-width: 1240px) 580px, (min-width: 861px) 46vw, 100vw"
              preload
            />
          </div>

          <div>
            <p className="text-sm font-medium text-ruby">
              {CATEGORY_LABEL[product.category]} · {CATEGORY_PURITY[product.category]}
            </p>
            <h1 className="mt-2 mb-4 text-[clamp(28px,2.8vw,36px)] leading-[1.12]">
              {product.title}
            </h1>
            <p className="max-w-[60ch] text-[15.5px] text-muted-foreground">{product.description}</p>

            <h2 className="mt-8 text-xl">Sizes and specifications</h2>
            <ProductSpecTable product={product} />

            <h2 className="mt-8 text-xl">How to order</h2>
            <p className="mt-3 max-w-[60ch] text-[16px] text-muted-foreground">
              Priced by weight. Send the size and quantity you need on
              WhatsApp or by phone and we reply with a quote. Parcel orders start at 50 grams,
              billed with a GST invoice.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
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
            <p className="mt-4 text-[15px] text-muted-foreground">
              Prefer email?{" "}
              <Link
                href={`/contact?product=${product.id}`}
                // One copy of /contact per product adds nothing for search.
                rel="nofollow"
                className="font-semibold text-ruby underline-offset-4 hover:underline"
              >
                Send an enquiry form
              </Link>
              .
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-[clamp(64px,8vw,100px)]">
            <SectionHeading eyebrow={meta.name} title={`More ${meta.name.toLowerCase()}`}>
              <Link
                href={`/${meta.slug}`}
                className="text-[15px] font-semibold text-ruby underline-offset-4 hover:underline"
              >
                See all {meta.name.toLowerCase()}
              </Link>
            </SectionHeading>
            <ProductGrid products={related} featured />
          </div>
        )}

        <PdfCatalogueBanner />
      </Wrap>
    </section>
  );
}

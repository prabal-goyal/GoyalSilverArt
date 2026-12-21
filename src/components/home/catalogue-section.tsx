import { Catalogue } from "@/components/home/catalogue";
import { SectionHeading, Wrap, sectionPadding } from "@/components/section-heading";
import { ProductGrid } from "@/components/product-grid";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { getProductsByIds, products } from "@/lib/products";
import { cn } from "@/lib/utils";

const bestsellerIds = [
  "seamless-ball",
  "lobster-lock",
  "ear-hook-rawa-spring",
  "rudraksh-cap",
  "ball-chain",
  "figaro-chain",
  "sitara-chain",
  "rassa-chain",
];

export function Bestsellers() {
  return (
    <section className={cn(sectionPadding, "pt-0!")}>
      <Wrap>
        <SectionHeading eyebrow="Bestsellers" title="Bestselling silver findings and chains" />
        <ProductGrid products={getProductsByIds(bestsellerIds)} featured />
      </Wrap>
    </section>
  );
}

export function CatalogueSection() {
  return (
    <section id="catalogue" className={cn("border-y bg-muted", sectionPadding)}>
      <Wrap>
        <SectionHeading
          eyebrow="Catalogue"
          title={`Full catalogue: ${products.length.toString()} silver findings and chains`}
          lede="Tap a product for sizes and more photos. Rates are shared on enquiry."
        />
        <Catalogue products={products} />
        <PdfCatalogueBanner />
      </Wrap>
    </section>
  );
}

export function PdfCatalogueBanner() {
  return (
    <div
      data-reveal
      className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-xl bg-ruby px-9 py-8 text-white"
    >
      <div>
        <h3 className="text-[23px]">Want the PDF catalogue?</h3>
        <p className="mt-1 text-[#f4dce3]">
          Photos and sizes for every product, sent to your WhatsApp.
        </p>
      </div>
      <WhatsappCtaButton
        variant="secondary"
        size="lg"
        label="Request the PDF"
        message="Hi, please send me your PDF catalogue of 925 silver components and chains."
      />
    </div>
  );
}

import { PdfCatalogueBanner } from "@/components/home/catalogue-section";
import { JsonLd } from "@/components/json-ld";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading, Wrap } from "@/components/section-heading";
import { CATEGORY_META, getProductsByCategory, type ProductCategory } from "@/lib/products";
import { breadcrumbJsonLd, productListJsonLd } from "@/lib/structured-data";

/** Shared body of /components and /chains: heading, full grid and the PDF banner. */
export function CategoryPage({ category }: { category: ProductCategory }) {
  const meta = CATEGORY_META[category];
  const products = getProductsByCategory(category);

  return (
    <section className="pt-32 pb-[clamp(72px,9vw,120px)]">
      <JsonLd data={productListJsonLd(category, products)} />
      <JsonLd data={breadcrumbJsonLd([[meta.name, `/${meta.slug}`]])} />
      <Wrap>
        <SectionHeading
          as="h1"
          eyebrow={`${meta.name} · ${products.length.toString()} products`}
          title={meta.heading}
          lede={meta.description}
        />
        <ProductGrid products={products} />
        <PdfCatalogueBanner />
      </Wrap>
    </section>
  );
}

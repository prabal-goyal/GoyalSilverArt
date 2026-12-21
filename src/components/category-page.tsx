import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PdfCatalogueBanner } from "@/components/home/catalogue-section";
import { JsonLd } from "@/components/json-ld";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading, Wrap } from "@/components/section-heading";
import {
  CATEGORY_GROUPS,
  CATEGORY_META,
  getProductsByCategory,
  getProductsByIds,
  productPath,
  type ProductCategory,
} from "@/lib/products";
import { productListJsonLd } from "@/lib/structured-data";

/** Shared body of /components and /chains: heading, full grid, buying guide and the PDF banner. */
export function CategoryPage({ category }: { category: ProductCategory }) {
  const meta = CATEGORY_META[category];
  const products = getProductsByCategory(category);

  return (
    <section className="pt-32 pb-[clamp(72px,9vw,120px)]">
      <JsonLd data={productListJsonLd(category, products)} />
      <Wrap>
        <Breadcrumbs trail={[[meta.name, `/${meta.slug}`]]} />
        <SectionHeading
          as="h1"
          eyebrow={`${meta.name} · ${products.length.toString()} products`}
          title={meta.heading}
          lede={meta.description}
        />
        <ProductGrid products={products} />

        <div className="mt-[clamp(56px,7vw,88px)] grid gap-10 min-[861px]:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-[clamp(22px,2.2vw,28px)]">{meta.guide.heading}</h2>
            {meta.guide.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[60ch] text-[16.5px] text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="grid gap-6 min-[541px]:grid-cols-2">
            {CATEGORY_GROUPS[category].map((group) => (
              <div key={group.heading}>
                <h3 className="text-base">{group.heading}</h3>
                <ul className="mt-2 space-y-1.5 text-[15.5px]">
                  {getProductsByIds(group.ids).map((product) => (
                    <li key={product.id}>
                      <Link
                        href={productPath(product)}
                        className="text-ruby underline-offset-4 hover:underline"
                      >
                        {product.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <PdfCatalogueBanner />
      </Wrap>
    </section>
  );
}

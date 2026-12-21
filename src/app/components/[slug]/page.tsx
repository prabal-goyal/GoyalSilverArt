import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductPage } from "@/components/product-page";
import { getProductInCategory, getProductsByCategory } from "@/lib/products";
import { productPageMetadata } from "@/lib/seo";

// Every product page is built at deploy time; an unknown slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProductsByCategory("components").map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductInCategory("components", slug);
  return product ? productPageMetadata(product) : {};
}

export default async function Page({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const product = getProductInCategory("components", slug);
  if (!product) notFound();
  return <ProductPage product={product} />;
}

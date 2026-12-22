import type { Metadata } from "next";

import { ContactSection } from "@/components/home/contact-section";
import { FaqSection } from "@/components/home/faq-section";
import { JsonLd } from "@/components/json-ld";
import { getProductById } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, contactPageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Contact for Wholesale Silver Findings Quotes",
  description:
    "Get a wholesale quote for 925 silver findings and silver chain on WhatsApp, phone or email. Goyal Silver Art, Johari Bazar, Jaipur. B2B buyers only.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { product: productId } = await searchParams;
  const product = productId ? getProductById(productId) : undefined;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["Contact", "/contact"]])} />
      <JsonLd data={contactPageJsonLd()} />
      <ContactSection headingLevel="h1" initialProduct={product?.title} className="pt-32!" />
      <FaqSection />
    </>
  );
}

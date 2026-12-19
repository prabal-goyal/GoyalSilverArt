import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/contact-form";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { getProductById } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Goyal Silver Art for 925 sterling silver jewellery component and chain inquiries: WhatsApp, phone, email, or the contact form.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { product: productId } = await searchParams;
  const product = productId ? getProductById(productId) : undefined;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-2xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-2 text-muted-foreground">
        Tell us what you need and we&apos;ll get back to you, or reach us
        directly on WhatsApp for the fastest response.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
        <ContactForm initialProduct={product?.title} />

        <aside className="flex flex-col gap-6">
          <WhatsappCtaButton className="w-full" />

          <div className="flex flex-col gap-2 text-sm">
            <p className="font-medium">{siteConfig.contactName}</p>
            {siteConfig.phones.map((phone) => (
              <Link
                key={phone.e164}
                href={`tel:${phone.e164}`}
                className="font-mono tabular-nums hover:underline"
              >
                {phone.display}
              </Link>
            ))}
            <Link href={`mailto:${siteConfig.email}`} className="hover:underline">
              {siteConfig.email}
            </Link>
            <p className="text-muted-foreground">{siteConfig.address.full}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

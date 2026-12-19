import type { Metadata } from "next";
import Link from "next/link";

import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

const description =
  "Goyal Silver Art is a GST-registered manufacturer and supplier of 925 sterling silver jewellery components and chain, based in Jaipur, serving B2B, bulk/wholesale buyers across India since 2024.";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-heading text-2xl font-semibold tracking-tight">
        About {siteConfig.name}
      </h1>
      <p className="mt-4 text-muted-foreground">{description}</p>

      <div className="mt-10 flex flex-col gap-8">
        <section>
          <h2 className="font-heading text-lg font-semibold">What we make</h2>
          <p className="mt-2 text-muted-foreground">
            We work in two lines: jewellery components (ear posts, ear
            hooks, ear push, jump rings, rudraksh caps, mogra wire, seamless
            balls) and silver chain in ball, mangal sootra, adjustable, box,
            snake, curve, and anchor constructions. Everything is 925
            sterling silver, sold by weight.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold">Who we sell to</h2>
          <p className="mt-2 text-muted-foreground">
            We sell B2B only, to jewellery makers and wholesalers, not
            individual consumers, in bulk quantities, across India. We
            currently work with multiple clients through our IndiaMART
            listing and direct WhatsApp inquiries.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold">Business details</h2>
          <dl className="mt-2 grid gap-1.5 text-sm text-muted-foreground">
            <div className="flex gap-2">
              <dt className="font-medium text-foreground">GSTIN:</dt>
              <dd className="font-mono tabular-nums">{siteConfig.gstNumber}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-foreground">Established:</dt>
              <dd className="font-mono tabular-nums">2024</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-foreground">Contact:</dt>
              <dd>{siteConfig.contactName}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-foreground">Address:</dt>
              <dd>{siteConfig.address.full}</dd>
            </div>
          </dl>
          <Link
            href={siteConfig.social.indiamart}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm hover:underline"
          >
            View our IndiaMART listing →
          </Link>
        </section>
      </div>

      <div className="mt-10">
        <WhatsappCtaButton />
      </div>
    </div>
  );
}

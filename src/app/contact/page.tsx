import Link from "next/link";

import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-2 text-muted-foreground">
        Contact form coming shortly. In the meantime, reach us directly:
      </p>
      <div className="mt-6 flex flex-col gap-2 text-sm">
        <Link
          href={`tel:${siteConfig.phone.e164}`}
          className="hover:underline"
        >
          {siteConfig.phone.display}
        </Link>
        <Link href={`mailto:${siteConfig.email}`} className="hover:underline">
          {siteConfig.email}
        </Link>
        <p className="text-muted-foreground">{siteConfig.address.full}</p>
      </div>
      <div className="mt-6">
        <WhatsappCtaButton />
      </div>
    </div>
  );
}

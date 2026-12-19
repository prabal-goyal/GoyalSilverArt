import Link from "next/link";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { ChainLinkDivider } from "@/components/chain-link-divider";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-graphite text-silver">
      <ChainLinkDivider className="text-silver/30" />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-heading text-sm font-semibold text-background">
              {siteConfig.name}
            </p>
            <p className="mt-2 text-sm">{siteConfig.tagline}</p>
            <p className="mt-4 font-mono text-xs tabular-nums">
              GSTIN: {siteConfig.gstNumber}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            {siteConfig.phones.map((phone) => (
              <Link
                key={phone.e164}
                href={`tel:${phone.e164}`}
                className="flex items-center gap-2 font-mono tabular-nums hover:text-background"
              >
                <PhoneIcon className="size-4 shrink-0" />
                {phone.display}
              </Link>
            ))}
            <Link
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 hover:text-background"
            >
              <MailIcon className="size-4 shrink-0" />
              {siteConfig.email}
            </Link>
            <span className="flex items-start gap-2">
              <MapPinIcon className="size-4 shrink-0 translate-y-0.5" />
              {siteConfig.address.full}
            </span>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <nav className="flex flex-col gap-1 text-sm sm:items-end">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-background"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <WhatsappCtaButton
              size="sm"
              className="bg-background text-foreground hover:bg-background/90"
            />
          </div>
        </div>

        <div className="my-6 border-t border-silver/20" />

        <p className="font-mono text-xs tabular-nums text-silver/70">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

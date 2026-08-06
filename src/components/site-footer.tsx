import Link from "next/link";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold">{siteConfig.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              GSTIN: {siteConfig.gstNumber}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link
              href={`tel:${siteConfig.phone.e164}`}
              className="flex items-center gap-2 hover:text-foreground"
            >
              <PhoneIcon className="size-4" />
              {siteConfig.phone.display}
            </Link>
            <Link
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 hover:text-foreground"
            >
              <MailIcon className="size-4" />
              {siteConfig.email}
            </Link>
            <span className="flex items-start gap-2">
              <MapPinIcon className="size-4 shrink-0 translate-y-0.5" />
              {siteConfig.address.full}
            </span>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <nav className="flex flex-col gap-1 text-sm text-muted-foreground sm:items-end">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <WhatsappCtaButton size="sm" />
          </div>
        </div>

        <Separator className="my-6" />

        <p className="text-xs text-muted-foreground">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

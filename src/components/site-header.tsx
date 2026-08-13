import Image from "next/image";
import Link from "next/link";

import { MobileNav } from "@/components/mobile-nav";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo.jpeg"
            alt={siteConfig.name}
            width={1024}
            height={1024}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="hidden font-heading text-sm font-semibold tracking-tight sm:inline">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {siteConfig.nav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsappCtaButton
            size="sm"
            className="hidden sm:inline-flex"
            label="WhatsApp Us"
          />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

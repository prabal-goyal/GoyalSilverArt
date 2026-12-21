import type { Metadata } from "next";
import Link from "next/link";

import { Wrap } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { CATEGORY_META } from "@/lib/products";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="pt-36 pb-[clamp(72px,9vw,120px)]">
      <Wrap className="max-w-180">
        <p className="text-sm font-semibold text-ruby">Error 404</p>
        <h1 className="mt-3 text-[clamp(30px,4vw,44px)]">This page could not be found</h1>
        <p className="mt-4 max-w-[60ch] text-[17px] text-muted-foreground">
          The link may be old or mistyped. Browse our 925 silver products below, or ask us on
          WhatsApp for the item you were looking for.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {Object.values(CATEGORY_META).map((meta) => (
            <Button
              key={meta.slug}
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<Link href={`/${meta.slug}`} />}
            >
              {meta.name}
            </Button>
          ))}
          <WhatsappCtaButton size="lg" />
        </div>
      </Wrap>
    </section>
  );
}

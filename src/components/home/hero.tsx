import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { PhotoWall } from "@/components/home/photo-wall";
import { Wrap } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";

// Verifiable facts rather than check-mark badges: a printed GSTIN says
// "registered business" more convincingly than a tick.
const facts = [
  { label: "Established", value: siteConfig.foundingYear },
  { label: "Purity", value: "925 · 90/92.5" },
  { label: "Shop", value: "Johari Bazar" },
  { label: "GSTIN", value: siteConfig.gstNumber },
];

export function Hero() {
  return (
    <section className="overflow-hidden bg-[radial-gradient(60%_70%_at_80%_30%,#fff_0%,transparent_70%)] pt-32 pb-18">
      <Wrap className="grid items-center gap-14 min-[901px]:grid-cols-[0.92fr_1.08fr]">
        <div data-reveal>
          <p className="eyebrow">
            <span>
              Supplier and wholesaler
              <span className="max-[480px]:hidden"> · </span>
              <span className="max-[480px]:block">Johari Bazar, Jaipur</span>
            </span>
          </p>
          <h1 className="mt-3.5 text-[clamp(30px,3.3vw,42px)] leading-[1.14] tracking-[-0.01em] text-balance">
            925 sterling silver findings and silver chains, wholesale from Jaipur
          </h1>
          <p className="mt-6 mb-8.5 max-w-[60ch] text-base text-muted-foreground">
            Goyal Silver Art supplies 925 sterling silver findings and jewellery components, and
            silver chain in 90 and 92.5 purity, wholesale to jewellers, retailers and workshops
            across India. Priced by weight, quoted on WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3">
            <WhatsappCtaButton
              size="lg"
              label="Get a quote on WhatsApp"
              className="max-[520px]:w-full"
            />
            <Button
              variant="outline"
              size="lg"
              className="max-[520px]:w-full"
              nativeButton={false}
              render={<Link href="/#catalogue" />}
            >
              Browse the catalogue
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
          <dl className="mt-10 grid grid-cols-2 border-y border-foreground/80 min-[641px]:flex">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-border py-3.5 pr-4 not-first:pl-4 min-[641px]:flex-auto max-[640px]:nth-[2n+1]:pl-0 max-[640px]:nth-[n+3]:border-t min-[641px]:not-first:border-l max-[640px]:even:border-l"
              >
                <dt className="text-[11.5px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-mono text-[13.5px] whitespace-nowrap">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <PhotoWall />
      </Wrap>
    </section>
  );
}

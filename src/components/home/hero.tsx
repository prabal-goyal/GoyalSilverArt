import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";

import { PhotoWall } from "@/components/home/photo-wall";
import { Wrap } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";

const trustPoints = [
  "925 sterling silver",
  "GST registered",
  "B2B and wholesale only",
  "Supplying across India",
];

export function Hero() {
  return (
    <section className="overflow-hidden bg-[radial-gradient(60%_70%_at_80%_30%,#fff_0%,transparent_70%)] pt-32 pb-18">
      <Wrap className="grid items-center gap-14 min-[901px]:grid-cols-[1.05fr_1fr]">
        <div data-reveal>
          <p className="text-sm font-semibold text-ruby">
            Manufacturer and wholesaler · Johari Bazar, Jaipur
          </p>
          <h1 className="mt-3.5 text-[clamp(34px,4.2vw,52px)] leading-[1.14] tracking-[-0.01em] text-balance">
            925 silver findings and chains, wholesale from Jaipur
          </h1>
          <p className="mt-6 mb-8.5 max-w-[60ch] text-lg text-muted-foreground">
            Goyal Silver Art manufactures 925 sterling silver findings, jewellery components and
            silver chain, and supplies them wholesale to jewellers, retailers and workshops across
            India. Priced by weight, quoted on WhatsApp.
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
          <ul className="mt-9 flex flex-wrap gap-2">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="inline-flex h-7.5 items-center gap-1.5 rounded-sm border bg-card px-2.5 text-[13.5px] font-medium whitespace-nowrap text-[#3d3a36]"
              >
                <CheckIcon className="size-3.5 text-ruby" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <PhotoWall />
      </Wrap>
    </section>
  );
}

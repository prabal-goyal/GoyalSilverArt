import { MapPinIcon } from "lucide-react";

import { ChainSlideshow } from "@/components/home/chain-slideshow";
import { ShopPhotos } from "@/components/home/shop-photos";
import { Wrap, sectionPadding } from "@/components/section-heading";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const facts = [
  { value: siteConfig.foundingYear, label: "Established" },
  { value: products.length.toString(), label: "Products" },
  { value: "925", label: "Sterling silver findings" },
];

interface AboutSectionProps {
  /** "h1" on the /about page, where this section is the page's main content. */
  headingLevel?: "h1" | "h2";
  className?: string;
}

export function AboutSection({ headingLevel: Heading = "h2", className }: AboutSectionProps) {
  return (
    <section id="about" className={cn(sectionPadding, className)}>
      <Wrap className="grid items-center gap-16 max-[860px]:gap-10 min-[861px]:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow">About us</p>
          <Heading className="mt-3.5 text-[clamp(26px,2.6vw,34px)]">
            A 925 silver findings supplier in Johari Bazar, Jaipur
          </Heading>
          <p className="mt-5 max-w-[60ch] text-[15.5px] text-muted-foreground">
            {siteConfig.name} was established in {siteConfig.foundingYear} by{" "}
            {siteConfig.contactName} in Johari Bazar, the street Jaipur&apos;s jewellers have
            traded on for generations.
          </p>
          <p className="mt-3.5 max-w-[60ch] text-[15.5px] text-muted-foreground">
            We supply manufacturers, wholesalers, retailers and workshops in bulk, with honest
            weights and quick replies. Individual customers are welcome at the shop too, even for a
            single length of chain.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4.5 border-t pt-6.5">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="font-serif text-3xl leading-none font-medium text-ruby">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
          <address className="mt-7 flex items-start gap-3.5 rounded-lg border bg-card px-4.5 py-4 text-[15px] not-italic">
            <MapPinIcon aria-hidden="true" className="mt-0.5 size-5.5 flex-none text-ruby" />
            <div>
              {siteConfig.address.line1}, {siteConfig.address.city} {siteConfig.address.postalCode},{" "}
              {siteConfig.address.state}
              <small className="mt-0.5 block text-sm text-muted-foreground">
                GSTIN {siteConfig.gstNumber}
              </small>
            </div>
          </address>
        </div>
        <ChainSlideshow />
      </Wrap>
      <Wrap>
        <ShopPhotos headingLevel={Heading === "h1" ? "h2" : "h3"} />
      </Wrap>
    </section>
  );
}

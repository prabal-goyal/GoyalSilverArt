import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PdfCatalogueBanner } from "@/components/home/catalogue-section";
import { HowToOrder } from "@/components/home/how-to-order";
import { Wrap } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "How to Order 925 Silver Findings Wholesale",
  description:
    "How to order 925 silver findings and silver chain wholesale from Jaipur: what to send, pricing by weight, GST invoice and delivery across India.",
  path: "/how-to-order",
});

// Only facts the client has confirmed: no payment terms or fixed lead times.
const enquiryChecklist = [
  "The product name, or a photo if it is a design we do not list",
  "The size you need: diameter in mm, wire gauge or chain thickness",
  "The quantity, by weight or by number of pieces",
  "The city the order is going to",
];

export default function HowToOrderPage() {
  return (
    <>
      <div className="pt-28">
        <Wrap>
          <Breadcrumbs trail={[["How to order", "/how-to-order"]]} />
        </Wrap>
      </div>
      <HowToOrder headingLevel="h1" className="pt-6!" />

      <section className="border-t pt-[clamp(56px,7vw,88px)] pb-[clamp(72px,9vw,120px)]">
        <Wrap>
          <div className="grid gap-x-12 gap-y-12 min-[861px]:grid-cols-3">
            <div>
              <h2 className="text-[clamp(22px,2.2vw,26px)]">What to send in your enquiry</h2>
              <ul className="mt-4 space-y-2.5 text-[15.5px] text-muted-foreground">
                {enquiryChecklist.map((item) => (
                  <li key={item} className="border-l-2 border-ruby pl-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[clamp(22px,2.2vw,26px)]">How pricing works</h2>
              <p className="mt-4 text-[15.5px] text-muted-foreground">
                Everything is priced by weight, so we quote once we know the item, size, quantity
                and, for chains, the purity (92.5 or 90). For small components we list pieces per
                gram, so you can work out how many pieces a given weight gives you. See the{" "}
                <Link href="/components" className="font-medium text-ruby underline-offset-4 hover:underline">
                  components
                </Link>{" "}
                and{" "}
                <Link href="/chains" className="font-medium text-ruby underline-offset-4 hover:underline">
                  silver chain
                </Link>{" "}
                catalogues for sizes.
              </p>
            </div>

            <div>
              <h2 className="text-[clamp(22px,2.2vw,26px)]">Who we supply</h2>
              <p className="mt-4 text-[15.5px] text-muted-foreground">
                Jewellery manufacturers, wholesalers, retailers and workshops across India, and
                individual customers too. Parcel orders start at 50 grams; you can buy less at our
                Johari Bazar shop. Every order is billed with a GST invoice (GSTIN{" "}
                <span className="font-mono text-[14px]">{siteConfig.gstNumber}</span>). Prefer
                email to WhatsApp?{" "}
                <Link href="/contact" className="font-medium text-ruby underline-offset-4 hover:underline">
                  Send an enquiry form
                </Link>
                .
              </p>
            </div>
          </div>

          <PdfCatalogueBanner />
        </Wrap>
      </section>
    </>
  );
}

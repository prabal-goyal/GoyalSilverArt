import Link from "next/link";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { EnquiryForm } from "@/components/home/enquiry-form";
import { Wrap, sectionPadding } from "@/components/section-heading";
import {
  defaultWhatsappMessage,
  mapsLink,
  siteConfig,
  whatsappLink,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

const panelClass = "rounded-xl border bg-card p-[clamp(26px,4vw,42px)] shadow-xs";
const wayClass =
  "flex items-center gap-3.5 rounded-lg border border-blush-line bg-card px-3.5 py-3 transition-[border-color,transform] duration-200";
const linkedWayClass = cn(wayClass, "hover:translate-x-0.75 hover:border-ruby");

interface ContactSectionProps {
  /** "h1" on the /contact page, where this section is the page's main content. */
  headingLevel?: "h1" | "h2";
  initialProduct?: string;
  className?: string;
}

export function ContactSection({
  headingLevel: Heading = "h2",
  initialProduct,
  className,
}: ContactSectionProps) {
  const [whatsappPhone, otherPhone] = siteConfig.phones;

  return (
    <section id="contact" className={cn(sectionPadding, className)}>
      <Wrap className="grid gap-6 min-[901px]:grid-cols-2">
        <div data-reveal className={cn(panelClass, "border-blush-line bg-blush")}>
          <p className="eyebrow">Contact</p>
          <Heading className="mt-3 mb-3.5 text-[clamp(26px,2.6vw,34px)]">
            Get a wholesale quote
          </Heading>
          <p className="max-w-[60ch] text-[15.5px] text-muted-foreground">
            The fastest reply is on WhatsApp.
          </p>

          <div className="mt-7 grid gap-2.5">
            <div className={wayClass}>
              <PhoneIcon aria-hidden="true" className="size-5.5 flex-none text-ruby" />
              <div>
                <small className="block text-[13px] text-muted-foreground">
                  {siteConfig.contactName}
                </small>
                <span className="flex flex-col gap-0.5 font-semibold">
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <Link href={`tel:${whatsappPhone.e164}`} className="hover:text-ruby">
                      {whatsappPhone.display}
                    </Link>
                    <Link
                      href={whatsappLink(defaultWhatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-blush-line bg-card px-1.75 py-px text-xs font-medium text-ruby"
                    >
                      WhatsApp
                    </Link>
                  </span>
                  <Link href={`tel:${otherPhone.e164}`} className="hover:text-ruby">
                    {otherPhone.display}
                  </Link>
                </span>
              </div>
            </div>
            <Link href={`mailto:${siteConfig.email}`} className={linkedWayClass}>
              <MailIcon aria-hidden="true" className="size-5.5 flex-none text-ruby" />
              <div>
                <small className="block text-[13px] text-muted-foreground">Email</small>
                <span className="font-semibold [overflow-wrap:anywhere]">{siteConfig.email}</span>
              </div>
            </Link>
            <Link
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className={linkedWayClass}
            >
              <MapPinIcon aria-hidden="true" className="size-5.5 flex-none text-ruby" />
              <div>
                <small className="block text-[13px] text-muted-foreground">Visit us</small>
                <span className="font-semibold">
                  {siteConfig.address.line1}, {siteConfig.address.city}{" "}
                  {siteConfig.address.postalCode}
                </span>
              </div>
            </Link>
          </div>
        </div>

        <div data-reveal className={cn(panelClass, "flex flex-col")}>
          <EnquiryForm initialProduct={initialProduct} />
        </div>
      </Wrap>
    </section>
  );
}

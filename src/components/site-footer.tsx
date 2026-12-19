import Image from "next/image";
import Link from "next/link";

import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

const linkClass = "[overflow-wrap:anywhere] hover:text-ruby";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const [whatsappPhone, otherPhone] = siteConfig.phones;

  return (
    <footer className="border-t bg-card pt-16 pb-25">
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <div className="grid grid-cols-1 gap-9 min-[481px]:grid-cols-2 min-[821px]:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={566}
              height={387}
              className="mb-3.5 w-28"
            />
            <p className="max-w-[60ch] text-[15px] text-muted-foreground">
              Manufacturer and supplier of 925 sterling silver jewellery components and chain.
              B2B and wholesale only.
            </p>
          </div>

          <FooterColumn title="Products">
            <Link className={linkClass} href="/components">Jewellery components</Link>
            <Link className={linkClass} href="/chains">Silver chain</Link>
            <Link className={linkClass} href="/#catalogue">Full catalogue</Link>
          </FooterColumn>

          <FooterColumn title="Company">
            <Link className={linkClass} href="/about">About us</Link>
            <Link className={linkClass} href="/#process">How to order</Link>
            <Link className={linkClass} href="/#faq">FAQ</Link>
            <Link
              className={linkClass}
              href={siteConfig.social.indiamart}
              target="_blank"
              rel="noopener noreferrer"
            >
              IndiaMART listing
            </Link>
          </FooterColumn>

          <FooterColumn title="Contact">
            <Link
              className={linkClass}
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {whatsappPhone.display}
            </Link>
            <Link className={linkClass} href={`tel:${otherPhone.e164}`}>
              {otherPhone.display}
            </Link>
            <Link className={linkClass} href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </Link>
          </FooterColumn>
        </div>

        <div className="mt-11 flex flex-wrap justify-between gap-2.5 border-t pt-5.5 text-sm text-muted-foreground">
          <span>
            &copy; {year} {siteConfig.name}, Johari Bazar, Jaipur · GSTIN {siteConfig.gstNumber}
          </span>
          <span>B2B only · Rates on enquiry</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3.5 text-sm font-semibold">{title}</p>
      <div className="grid gap-2.5 text-[15px] text-muted-foreground">{children}</div>
    </div>
  );
}

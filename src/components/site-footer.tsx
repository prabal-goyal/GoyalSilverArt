import Link from "next/link";

import { Logo } from "@/components/logo";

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
            <Logo className="mb-4" />
            <p className="max-w-[60ch] text-[15px] text-muted-foreground">
              Supplier of 925 sterling silver jewellery components and silver chain in 90 or 92.5 purity.
              Wholesale and shop sales.
            </p>
          </div>

          <FooterColumn title="Products">
            <Link className={linkClass} href="/components">Jewellery components</Link>
            <Link className={linkClass} href="/chains">Silver chain</Link>
            <Link className={linkClass} href="/#catalogue">Full catalogue</Link>
          </FooterColumn>

          <FooterColumn title="Company">
            <Link className={linkClass} href="/about">About us</Link>
            <Link className={linkClass} href="/how-to-order">How to order</Link>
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
            &copy; {year} {siteConfig.name}, Johari Bazar, Jaipur
            <span className="max-[560px]:hidden"> · </span>
            <span className="max-[560px]:block">GSTIN {siteConfig.gstNumber}</span>
          </span>
          <span>Wholesale and retail · Rates on enquiry</span>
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

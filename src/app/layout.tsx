import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

import { GoogleTagManager } from "@/components/google-tag-manager";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { WhatsappFab } from "@/components/whatsapp-fab";
import { ogImage } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { businessJsonLd, websiteJsonLd } from "@/lib/structured-data";

// Serif headings (Source Serif's optical-size axis gives large headings its
// crisper, higher-contrast display cut), IBM Plex Sans for body text, and
// Plex Mono for sizes and specs so they read like a manufacturer's spec sheet.
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: "variable",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `925 Silver Findings & Chain Wholesale, Jaipur · ${siteConfig.name}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "Jewellery manufacturing",
  other: { "geo.region": "IN-RJ", "geo.placename": "Jaipur" },
  openGraph: {
    title: `925 Silver Findings & Chain Wholesale, Jaipur · ${siteConfig.name}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `925 Silver Findings & Chain Wholesale, Jaipur · ${siteConfig.name}`,
    description: siteConfig.description,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${sourceSerif.variable} ${plexSans.variable} ${plexMono.variable} antialiased`}
    >
      <body>
        <JsonLd data={businessJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsappFab />
        <SmoothScroll />
        <GoogleTagManager />
      </body>
    </html>
  );
}

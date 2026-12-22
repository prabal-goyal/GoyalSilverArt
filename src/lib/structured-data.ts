// schema.org JSON-LD builders. Google reads these to understand the business
// (name, address, phone, area served), the product lists on category pages
// and the breadcrumb trail on every inner page.
//
// Products are listed as an ItemList rather than as Product entities: Google
// treats a Product without price, review or rating as invalid, and this site
// deliberately shows no prices. The same applies to product pages, which
// carry only breadcrumbs.

import { CATEGORY_META, type Product, type ProductCategory, productPath } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

const businessId = `${siteConfig.url}/#business`;

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "@id": businessId,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo-mark.png`,
    image: `${siteConfig.url}/og-image.jpg`,
    telephone: siteConfig.phones.map((phone) => phone.e164),
    email: siteConfig.email,
    foundingDate: siteConfig.foundingYear,
    founder: { "@type": "Person", name: siteConfig.contactName },
    taxID: siteConfig.gstNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: { "@type": "Country", name: "India" },
    sameAs: [siteConfig.social.indiamart],
    contactPoint: siteConfig.phones.map((phone, index) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: phone.e164,
      // The first number is also the WhatsApp line and the main contact.
      ...(index === 0 && { email: siteConfig.email }),
      areaServed: "IN",
    })),
    knowsAbout: [
      "925 sterling silver findings",
      "Silver jewellery components",
      "Silver chain",
    ],
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteConfig.url}/contact`,
    name: `Contact ${siteConfig.name}`,
    about: { "@id": businessId },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

/** Breadcrumb trail from the home page; each entry is [name, path]. */
export function breadcrumbJsonLd(trail: [name: string, path: string][]) {
  const items: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteConfig.url}${path === "/" ? "" : path}`,
    })),
  };
}

export function productListJsonLd(category: ProductCategory, products: Product[]) {
  const meta = CATEGORY_META[category];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: meta.heading,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      description: product.description,
      image: product.images[0] ? `${siteConfig.url}${product.images[0]}` : undefined,
      url: `${siteConfig.url}${productPath(product)}`,
    })),
  };
}

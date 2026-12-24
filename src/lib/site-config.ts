// Central place for business info the client can hand-edit later — real values only, no TODOs.

import type { Product } from "@/lib/products";

export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Goyal Silver Art",
  tagline: "925 Silver Findings and Silver Chain, Wholesale from Jaipur",
  // Kept under ~155 characters so Google shows it whole in search results.
  description:
    "925 silver findings and components, plus 90 and 92.5 purity silver chain, sold wholesale from Johari Bazar, Jaipur. Parcels from 50 grams.",
  foundingYear: "2024",
  url: "https://www.goyalsilverart.in",

  contactName: "Vishnu Kumar Goyal",

  // First entry is also the WhatsApp number; both take normal calls.
  phones: [
    { e164: "+919413205506", display: "+91 94132 05506" },
    { e164: "+919079363736", display: "+91 90793 63736" },
  ],

  whatsappNumber: "919413205506",

  // Shown on the site; also the mailbox the enquiry form sends from (GoDaddy SMTP).
  email: "info@goyalsilverart.in",

  // Where enquiry-form submissions are delivered.
  enquiryInbox: "goyalsilverart@gmail.com",

  address: {
    line1: "1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex, Johari Bazar",
    city: "Jaipur",
    postalCode: "302003",
    state: "Rajasthan",
    country: "India",
    full: "1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex, Johari Bazar, Jaipur 302003, Rajasthan, India",
  },

  // Worded to follow "open", e.g. "We are open Monday to Saturday, ...".
  shopHours: "Monday to Saturday, 11\u00a0AM to 7:30\u00a0PM",

  gstNumber: "08ACOPG8093R1ZJ",

  // Google Tag Manager container (public ID, safe in client code).
  gtmId: "GTM-TBMX2QWP",

  social: {
    indiamart: "https://www.indiamart.com/goyalsilverart/",
  },

  // Main navigation. Section links point at the home page so they work from
  // every route; the two category pages are real routes for search.
  nav: [
    { label: "Components", href: "/components" },
    { label: "Silver Chain", href: "/chains" },
    { label: "How to order", href: "/how-to-order" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;

/** Builds a wa.me click-to-chat link, optionally prefilled with a message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Default prefilled message for generic (non-product) WhatsApp CTAs. */
export const defaultWhatsappMessage =
  "Hi, I'd like a quote for silver components or chain.\n\nItem:\nSize:\nQuantity:\nCity:";

/** Blank lines for the buyer to fill in, asking only what applies to the product. */
function orderDetailLines(product: Product): string[] {
  return [
    ...(product.types ? [`Type (${product.types.join(" or ")}):`] : []),
    "Size:",
    ...(product.alsoIn925 ? ["Purity (90 or 92.5):"] : []),
    ...(product.hasDiamondCutting ? ["Diamond cutting, 92.5 only (yes or no):"] : []),
    "Quantity:",
    "City:",
  ];
}

/** Prefilled WhatsApp message asking for a quote on one product. */
export function productWhatsappMessage(product: Product): string {
  return [`Hi, I'd like a quote for ${product.title}.`, "", ...orderDetailLines(product)].join("\n");
}

/** Prefilled WhatsApp message asking for a sample. It asks the price because samples are paid. */
export function sampleWhatsappMessage(product: Product): string {
  return [
    `Hi, I'd like a sample of ${product.title}. Please share the price and availability.`,
    "",
    ...orderDetailLines(product),
  ].join("\n");
}

/** The shop on Google Maps (link supplied by the client). */
export const mapsLink = "https://maps.app.goo.gl/WiLT6ZY88yo4ZwER8";

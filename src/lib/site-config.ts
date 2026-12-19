// Central place for business info the client can hand-edit later — real values only, no TODOs.

export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Goyal Silver Art",
  tagline: "925 Sterling Silver Jewellery Components & Chain",
  description:
    "Manufacturer and supplier of 925 sterling silver jewellery components and chain, based in Jaipur. B2B, bulk/wholesale only, GST-registered, serving buyers across India.",
  url: "https://www.goyalsilverart.in",

  contactName: "Vishnu Kumar Goyal",

  // First entry is also the WhatsApp number; both take normal calls.
  phones: [
    { e164: "+919413205506", display: "+91 94132 05506" },
    { e164: "+919079363736", display: "+91 90793 63736" },
  ],

  whatsappNumber: "919413205506",

  email: "goyalvishnu194@gmail.com",

  address: {
    line1: "1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex, Johari Bazar",
    city: "Jaipur",
    postalCode: "302003",
    state: "Rajasthan",
    country: "India",
    full: "1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex, Johari Bazar, Jaipur 302003, Rajasthan, India",
  },

  gstNumber: "08ACOPG8093R1ZJ",

  social: {
    indiamart: "https://www.indiamart.com/goyalsilverart/profile.html",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Jewellery Components", href: "/components" },
    { label: "Silver Chain", href: "/chains" },
    { label: "About", href: "/about" },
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
  "Hi, I'm interested in your silver jewellery products. Could you share more details?";

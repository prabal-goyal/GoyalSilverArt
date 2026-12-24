// FAQ shown on the home and contact pages. Answers confirmed by the client on
// 2026-12-22 and 2026-12-24. They chose not to cover delivery charges, payment terms, returns,
// hallmarking or GST invoices, so don't add answers on those without asking.

import { siteConfig } from "@/lib/site-config";

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Do you sell to individual customers?",
    answer:
      "Yes. We supply jewellery manufacturers, wholesalers, retailers and workshops in bulk, and individual customers are welcome too. You can visit our shop and buy a small quantity, such as a single length of chain.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "For orders sent by parcel, the minimum is 50 grams. If you buy at our shop in Johari Bazar, you can take less.",
  },
  {
    question: "Do you take orders from outside India?",
    answer:
      "Yes, orders from abroad are welcome. Send us the items, quantity and your country on WhatsApp, and we will confirm the rate and delivery to your location.",
  },
  {
    question: "How are prices worked out?",
    answer:
      "The rate is the labour charge for that item plus the silver price at the time of purchase. Send the item, size and quantity on WhatsApp and we reply with a quote.",
  },
  {
    question: "What purity is your silver?",
    answer:
      "Our components are 925 sterling silver. Our chain designs come in 90 purity, except mangalsutra chain, where the purity depends on availability. Anchor, adjustable, ball, box, curb, Motia, rassa and Sitara chain are also available in 92.5 (925 sterling). The diamond cutting versions of anchor and curb chain come in 92.5 only. Tell us which purity you need when you order.",
  },
  {
    question: "Is 925 silver the same as 92.5 silver?",
    answer:
      "Yes. Both mean the metal is 92.5% pure silver, which is the sterling silver standard.",
  },
  {
    question: "How long do making and dispatch take?",
    answer:
      "It depends on whether the item is available. Send us your requirement and we will confirm the making and dispatch time.",
  },
  {
    question: "Can you send samples?",
    answer:
      "Yes, we can send paid samples. Message us on WhatsApp with the items you want to see and we will share the sample price. The 50 gram minimum does not apply to samples.",
  },
  {
    question: "Can I ask for a custom size or design?",
    answer:
      "Yes, depending on availability. Larger sizes can be made on order, but we cannot make sizes smaller than the ones listed. Share your specification or a photo and we will tell you what is possible.",
  },
  {
    question: "Can I visit your shop?",
    answer:
      `Yes. We are open ${siteConfig.shopHours}, at ${siteConfig.address.line1}, ${siteConfig.address.city}.`,
  },
];

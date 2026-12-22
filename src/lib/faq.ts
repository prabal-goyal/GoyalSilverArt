// FAQ shown on the home page. These are DRAFT answers written from the known
// business facts; replace them with the client's own answers before launch.
// Once confirmed, they can also be published as FAQPage structured data.

export interface FaqItem {
  question: string;
  answer: string;
}

/** Shown under the FAQ heading while the answers are drafts; set to null once confirmed. */
export const faqNote: string | null =
  "Draft answers, to be confirmed with the business before launch.";

export const faqs: FaqItem[] = [
  {
    question: "Do you sell to individual customers?",
    answer:
      "No. We supply businesses only: jewellery manufacturers, wholesalers, retailers and workshops buying in bulk.",
  },
  {
    question: "How are prices worked out?",
    answer:
      "Products are priced by weight, in line with the day's silver rate. Send the item, size and quantity on WhatsApp and we reply with a quote.",
  },
  {
    question: "What purity is your silver?",
    answer:
      "Our components are 925 sterling silver. Most of our chain designs are 90 purity silver and some are 92.5 (925 sterling), so please confirm the purity of the design you need before you order.",
  },
  {
    question: "Is 925 silver the same as 92.5 silver?",
    answer:
      "Yes. Both mean the metal is 92.5% pure silver, which is the sterling silver standard.",
  },
  {
    question: "Is there a minimum order quantity?",
    answer:
      "Minimums depend on the product and size. Tell us what you need and we will confirm.",
  },
  {
    question: "Do you deliver outside Jaipur?",
    answer:
      "Yes, we supply buyers across India. Delivery details are confirmed with each order.",
  },
  {
    question: "Can I ask for a size or design that is not listed?",
    answer:
      "Yes. Many items come in several sizes. Share your specification or a photo and we will tell you what is possible.",
  },
  {
    question: "Do you give a GST invoice?",
    answer: "Yes. Every order is billed with a GST invoice.",
  },
];

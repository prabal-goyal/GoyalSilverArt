import Link from "next/link";

import { Wrap, sectionPadding } from "@/components/section-heading";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Share your requirement",
    text: "Send product names, sizes, photos or a sample reference with the quantity you need.",
  },
  { title: "Receive a quote", text: "We confirm what is available and quote by weight." },
  { title: "Confirm the order", text: "Approve the quote and we prepare your goods." },
  {
    title: "Dispatch by courier",
    text: "Parcels reach most places in India, and orders from abroad are welcome. We check with the logistics company and confirm delivery to your location when you enquire.",
  },
];

/** Sticky title beside a vertical timeline; each step's number fills in as it scrolls into view. */
interface HowToOrderProps {
  /** "h1" on the /how-to-order page, where this section is the page's main content. */
  headingLevel?: "h1" | "h2";
  className?: string;
}

export function HowToOrder({ headingLevel: Heading = "h2", className }: HowToOrderProps) {
  return (
    <section id="process" className={cn(sectionPadding, className)}>
      <Wrap className="grid gap-15 max-[860px]:gap-9 min-[861px]:grid-cols-[.9fr_1.1fr]">
        <div data-reveal className="self-start min-[861px]:sticky min-[861px]:top-27.5">
          <p className="eyebrow">How to order</p>
          <Heading className="mt-3 mb-4 text-[clamp(26px,2.6vw,34px)]">
            How to order silver findings wholesale
          </Heading>
          <p className="max-w-[60ch] text-[15.5px] text-muted-foreground">
            Four steps, all on WhatsApp. No accounts, no carts: talk directly to the
            people at our Johari Bazar shop.
          </p>
          <WhatsappCtaButton size="lg" label="Get a quote" className="mt-7" />
          {Heading === "h2" && (
            <Link
              href="/how-to-order"
              className="mt-4 block text-[15px] font-semibold text-ruby underline-offset-4 hover:underline"
            >
              Read the full ordering guide
            </Link>
          )}
        </div>

        <ol className="relative m-0 list-none p-0">
          {steps.map((step, index) => (
            <li key={step.title} data-reveal className="group relative pb-10 pl-19.5 not-last:before:absolute not-last:before:inset-y-0 not-last:before:left-5.75 not-last:before:w-0.5 not-last:before:bg-border last:pb-0">
              <span className="absolute top-0 left-0 grid size-12 place-items-center rounded-full border border-line-strong bg-card font-serif text-[19px] font-semibold text-ruby transition-colors duration-500 group-[.is-in]:border-ruby group-[.is-in]:bg-ruby group-[.is-in]:text-white">
                {index + 1}
              </span>
              <h3 className="mt-2 mb-1.5 text-xl">{step.title}</h3>
              <p className="text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

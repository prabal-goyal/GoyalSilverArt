import { Wrap, sectionPadding } from "@/components/section-heading";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";

const steps = [
  {
    title: "Share your requirement",
    text: "Send product names, sizes, photos or a sample reference with the quantity you need.",
  },
  { title: "Receive a quote", text: "We confirm what is available and quote by weight." },
  { title: "Confirm the order", text: "Approve the quote and we prepare your goods." },
  { title: "Dispatch with GST invoice", text: "Packed and sent to you anywhere in India." },
];

/** Sticky title beside a vertical timeline; each step's number fills in as it scrolls into view. */
export function HowToOrder() {
  return (
    <section id="process" className={sectionPadding}>
      <Wrap className="grid gap-15 max-[860px]:gap-9 min-[861px]:grid-cols-[.9fr_1.1fr]">
        <div data-reveal className="self-start min-[861px]:sticky min-[861px]:top-27.5">
          <p className="text-sm font-semibold text-ruby">How to order</p>
          <h2 className="mt-3 mb-4 text-[clamp(30px,4vw,44px)]">
            How to order silver findings wholesale
          </h2>
          <p className="max-w-[60ch] text-[17px] text-muted-foreground">
            Four steps, all on WhatsApp. No accounts, no carts: talk directly to the people who
            make your silver.
          </p>
          <WhatsappCtaButton size="lg" label="Start an enquiry" className="mt-7" />
        </div>

        <ol className="relative m-0 list-none p-0 before:absolute before:top-3 before:bottom-3 before:left-5.75 before:w-0.5 before:bg-border before:content-['']">
          {steps.map((step, index) => (
            <li key={step.title} data-reveal className="group relative pb-10 pl-19.5 last:pb-0">
              <span className="absolute top-0 left-0 grid size-12 place-items-center rounded-full border border-line-strong bg-card font-serif text-[19px] font-semibold text-ruby transition-colors duration-500 group-[.is-in]:border-ruby group-[.is-in]:bg-ruby group-[.is-in]:text-white">
                {index + 1}
              </span>
              <h3 className="mt-2 mb-1.5 text-2xl">{step.title}</h3>
              <p className="text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

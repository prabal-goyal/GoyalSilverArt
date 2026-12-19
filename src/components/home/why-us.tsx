import { SectionHeading, Wrap, sectionPadding } from "@/components/section-heading";
import { cn } from "@/lib/utils";

const reasons = [
  {
    title: "True sterling",
    text: "Every component and chain is made in 925 sterling silver.",
    icon: null,
  },
  {
    title: "Weight-based rates",
    text: "Quotes by weight, with pieces-per-gram listed where it matters.",
    icon: <path d="M6 32h28M10 32V18M20 32V10M30 32V22" />,
  },
  {
    title: "Direct from the maker",
    text: "Made by our own team in Johari Bazar, so repeat orders match.",
    icon: (
      <>
        <circle cx="20" cy="20" r="14" />
        <path d="M20 11v9l6 4" />
      </>
    ),
  },
  {
    title: "Pan-India supply",
    text: "Bulk orders for buyers across India, with a GST invoice.",
    icon: (
      <>
        <path d="M4 12h20v16H4zM24 18h7l5 5v5H24z" strokeLinejoin="round" />
        <circle cx="11" cy="30" r="3" />
        <circle cx="30" cy="30" r="3" />
      </>
    ),
  },
];

export function WhyUs() {
  return (
    <section className={cn("border-y border-blush-line bg-blush", sectionPadding)}>
      <Wrap>
        <SectionHeading
          eyebrow="Why Goyal Silver Art"
          title="A reliable 925 silver supplier for jewellers"
        />
        <div className="grid gap-4.5 min-[541px]:grid-cols-2 min-[981px]:grid-cols-4">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              data-reveal
              className="rounded-xl border border-blush-line bg-card px-6 py-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              {reason.icon ? (
                <span className="mb-4.5 grid size-12 place-items-center rounded-xl bg-ruby-soft text-ruby">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="size-6.5"
                  >
                    {reason.icon}
                  </svg>
                </span>
              ) : (
                <b className="mb-4.5 block font-serif text-[44px] leading-none font-semibold text-ruby">
                  925
                </b>
              )}
              <h3 className="mb-2 text-[22px]">{reason.title}</h3>
              <p className="text-[15.5px] text-muted-foreground">{reason.text}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

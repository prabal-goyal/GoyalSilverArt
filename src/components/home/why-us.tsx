import { SectionHeading, Wrap, sectionPadding } from "@/components/section-heading";
import { cn } from "@/lib/utils";

const reasons = [
  {
    title: "Clear purity",
    text: "Components in 925 sterling silver. Most chains in 90 purity, with 8 designs also in 92.5.",
    icon: null,
  },
  {
    title: "Weight-based rates",
    text: "Labour charge plus the silver price at the time of purchase.",
    icon: <path d="M6 32h28M10 32V18M20 32V10M30 32V22" />,
  },
  {
    title: "Parcel or shop",
    text: "Parcel orders from 50 grams. Need less? Buy it at our Johari Bazar shop.",
    icon: (
      <>
        <circle cx="20" cy="20" r="14" />
        <path d="M20 11v9l6 4" />
      </>
    ),
  },
  {
    title: "Across India and abroad",
    text: "Parcels sent by courier to most places in India. Orders from abroad are welcome too, with delivery confirmed when you enquire.",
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
  // The page's one dark band gives the light layout an anchor. Ruby is too
  // dark to read on near-black, so accents switch to a light rose.
  return (
    <section
      className={cn("bg-foreground text-background [&_.eyebrow]:text-[#e7a6b8]", sectionPadding)}
    >
      <Wrap>
        <SectionHeading
          eyebrow="Why Goyal Silver Art"
          title="A reliable 925 silver supplier for jewellers"
        />
        <div className="grid gap-px border border-white/15 bg-white/15 min-[541px]:grid-cols-2 min-[981px]:grid-cols-4">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              data-reveal
              className="bg-foreground px-7 py-8 transition-colors duration-300 hover:bg-[#25231f]"
            >
              {reason.icon ? (
                <span className="mb-5 grid size-12 place-items-center rounded-sm border border-white/20 text-[#e7a6b8]">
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
                <b className="mb-5 block font-serif text-[36px] leading-none font-medium text-[#e7a6b8]">
                  925
                </b>
              )}
              <h3 className="mb-2 text-lg">{reason.title}</h3>
              <p className="text-[15.5px] text-[#c9c2b8]">{reason.text}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

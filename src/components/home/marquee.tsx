const items = [
  "Seamless balls",
  "Lobster locks",
  "Rudraksh caps",
  "Ear posts and pushes",
  "Ball chain",
  "Figaro chain",
  "Box chain",
  "Mogra wire",
];

/** Scrolling strip of product names. Doubled so the loop is seamless. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y bg-card py-4.5">
      <div className="marquee-track flex w-max">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index.toString()}`}
            className="flex items-center gap-10 pr-10 font-serif text-xl font-medium whitespace-nowrap text-[#46423d] after:size-1.5 after:rotate-45 after:bg-ruby after:content-['']"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

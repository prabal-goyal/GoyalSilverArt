import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lede?: string;
  /** Use "h1" when the heading is the page's main title. */
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
}

/** Eyebrow, heading and optional lede used at the top of every section; children sit to the right. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  as: Heading = "h2",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={cn("mb-11 flex flex-wrap items-end justify-between gap-x-10 gap-y-5", className)}
    >
      <div className="max-w-165">
        <p className="text-sm font-semibold text-ruby">{eyebrow}</p>
        <Heading className="my-3 text-[clamp(30px,4vw,44px)]">{title}</Heading>
        {lede ? <p className="max-w-[60ch] text-[17px] text-muted-foreground">{lede}</p> : null}
      </div>
      {children}
    </div>
  );
}

/** Standard page width used by every section. */
export function Wrap({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-[min(1240px,100%-40px)]", className)}>{children}</div>;
}

/** Vertical rhythm shared by every section. */
export const sectionPadding = "py-[clamp(72px,9vw,120px)]";

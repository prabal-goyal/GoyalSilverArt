import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const SILVER = "#a3a6ab";

/**
 * The client's GS monogram, redrawn as a crisp vector: a thin ring around
 * serif initials, with the S's silver echo from the original artwork. The
 * original file sits in a large white canvas with a tiny wordmark, so it
 * read poorly at header size; this keeps the same look, cropped tight.
 * scripts/make-logo-assets.mjs draws the same mark for the image files.
 */
export function LogoMark({ className }: { className?: string }) {
  const font = { fontFamily: "var(--font-source-serif), Georgia, serif" };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("shrink-0", className)}>
      <circle cx="24" cy="24" r="22.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <g fontSize="21" fontWeight="500" letterSpacing="-1.2" textAnchor="middle" style={font}>
        <text x="24.55" y="31.15" fill={SILVER}>
          <tspan fillOpacity="0">G</tspan>S
        </text>
        <text x="24" y="31" fill="currentColor">
          GS
        </text>
      </g>
    </svg>
  );
}

/** Mark plus the business name in spaced capitals, as in the original logo. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3 text-foreground", className)}>
      <LogoMark className="size-10.5" />
      <span className="font-serif text-[15px] font-medium tracking-[0.2em] whitespace-nowrap max-[359px]:tracking-[0.12em] uppercase">
        {siteConfig.name}
      </span>
    </span>
  );
}

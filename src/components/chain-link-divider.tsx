import { useId } from "react";

import { cn } from "@/lib/utils";

interface ChainLinkDividerProps {
  className?: string;
}

/**
 * Signature motif — a minimal line-drawn interlocking-ring pattern, drawn
 * from two real products in this catalog (jump rings, chain), used as a
 * structural divider in place of a plain rule. Kept deliberately quiet:
 * unfilled linework, sized to read as a hairline detail, not a graphic.
 * Use sparingly (2-3 places sitewide) — it's the one aesthetic risk this
 * design takes, so it loses its effect if it shows up everywhere.
 */
export function ChainLinkDivider({ className }: ChainLinkDividerProps) {
  const patternId = useId();

  return (
    <svg aria-hidden="true" className={cn("h-4 w-full text-border", className)}>
      <pattern
        id={patternId}
        width={36}
        height={20}
        patternUnits="userSpaceOnUse"
        patternContentUnits="userSpaceOnUse"
      >
        <ellipse
          cx={9}
          cy={10}
          rx={8}
          ry={4.5}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.25}
        />
        <ellipse
          cx={27}
          cy={10}
          rx={4.5}
          ry={8}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.25}
        />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

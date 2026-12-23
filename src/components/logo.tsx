import { useId } from "react";

import {
  LOGO_A_PATH,
  LOGO_CENTER,
  LOGO_G_PATH,
  LOGO_GOLD,
  LOGO_LETTER_GAP,
  LOGO_MAROON,
  LOGO_S_PATH,
  LOGO_VIEW_BOX,
  logoRingRadius,
} from "@/lib/logo-geometry";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// Heavier than the ring on the printed logo, which would be a faint hairline at header size.
const RING_WIDTH = 10;

/** The GSA monogram. scripts/make-logo-assets.mjs draws the same mark for the image files. */
export function LogoMark({ className }: { className?: string }) {
  const maskId = useId();
  const { x, y, size } = LOGO_VIEW_BOX;
  const box = { x, y, width: size, height: size };

  return (
    <svg
      viewBox={`${String(x)} ${String(y)} ${String(size)} ${String(size)}`}
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" {...box}>
        <rect {...box} fill="#fff" />
        <g fill="#000" stroke="#000" strokeWidth={LOGO_LETTER_GAP} strokeLinejoin="round">
          <path d={LOGO_G_PATH} />
          <path d={LOGO_S_PATH} />
        </g>
      </mask>
      <circle
        cx={LOGO_CENTER}
        cy={LOGO_CENTER}
        r={logoRingRadius(RING_WIDTH)}
        fill="none"
        stroke={LOGO_MAROON}
        strokeWidth={RING_WIDTH}
      />
      <path d={LOGO_A_PATH} fill={LOGO_GOLD} mask={`url(#${maskId})`} />
      <g fill={LOGO_MAROON}>
        <path d={LOGO_G_PATH} />
        <path d={LOGO_S_PATH} />
      </g>
    </svg>
  );
}

/** Mark plus the business name in spaced capitals. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3 text-foreground", className)}>
      <LogoMark className="size-12" />
      <span className="font-serif text-[15px] font-medium tracking-[0.2em] whitespace-nowrap max-[359px]:tracking-[0.12em] uppercase">
        {siteConfig.name}
      </span>
    </span>
  );
}

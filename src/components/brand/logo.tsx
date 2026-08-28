import Image from "next/image";

import { cn } from "@/lib/utils";
import { LOCKUP_DESCRIPTOR, WORDMARK } from "./logo-geometry";
import { MarketClocks } from "./market-clocks";

/**
 * `brand`  — full-colour official mark / lockup.
 * `white`  — light treatment for dark photography (still uses brand mark).
 * `navy`   — dark wordmark variant for light surfaces.
 * `mono`   — inherits `currentColor` for the wordmark only.
 */
export type LogoTone = "brand" | "white" | "navy" | "mono";

type MarkProps = {
  tone?: LogoTone;
  className?: string;
  animated?: boolean;
};

/** Official Synergy S-mark with sparkles (transparent PNG). */
export function SynergyMark({
  className,
  animated = false,
}: MarkProps) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={265}
      height={265}
      className={cn(
        "block h-full w-auto object-contain",
        animated &&
          "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.04]",
        className,
      )}
      aria-hidden
      priority
    />
  );
}

type LogoProps = {
  /** `horizontal` for nav bars, `vertical` for stacked/centred placements. */
  orientation?: "horizontal" | "vertical";
  tone?: LogoTone;
  /** Hide the "Maintenance Services" descriptor for very small placements. */
  showDescriptor?: boolean;
  animated?: boolean;
  className?: string;
};

export function Logo({
  orientation = "horizontal",
  tone = "brand",
  showDescriptor = true,
  animated = false,
  className,
}: LogoProps) {
  const isVertical = orientation === "vertical";

  const wordmarkColor =
    tone === "white"
      ? "text-white"
      : tone === "mono"
        ? "text-current"
        : tone === "navy"
          ? "text-navy-900"
          : "text-[#0A4DCE]";

  const descriptorColor =
    tone === "white"
      ? "text-white/70"
      : tone === "mono"
        ? "text-current opacity-60"
        : "text-navy-800";

  // Vertical: official stacked lockup artwork
  if (isVertical) {
    return (
      <span
        className={cn("inline-flex select-none flex-col items-center", className)}
        aria-label={`${WORDMARK} ${LOCKUP_DESCRIPTOR} Australia and New Zealand`}
        role="img"
      >
        <Image
          src="/brand/logo-lockup.png"
          alt={`${WORDMARK} ${LOCKUP_DESCRIPTOR}`}
          width={384}
          height={409}
          className={cn(
            "h-auto w-[min(14rem,70vw)] object-contain",
            animated &&
              "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.02]",
          )}
          priority
        />
        <MarketClocks tone={tone} className="mt-1.5" />
      </span>
    );
  }

  // Horizontal: mark + wordmark for nav / footer
  return (
    <span
      className={cn(
        "inline-flex select-none flex-row items-center gap-2 sm:gap-2.5",
        className,
      )}
      aria-label={`${WORDMARK} ${LOCKUP_DESCRIPTOR} Australia and New Zealand`}
      role="img"
    >
      <SynergyMark
        tone={tone}
        animated={animated}
        className="h-9 sm:h-10"
      />

      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            "font-display text-lg leading-none sm:text-xl",
            wordmarkColor,
          )}
          style={{ fontWeight: 700, letterSpacing: "0.06em" }}
        >
          {WORDMARK}
        </span>
        {showDescriptor && (
          <span
            className={cn(
              "mt-1 text-[0.5rem] leading-none uppercase sm:text-[0.5625rem]",
              descriptorColor,
            )}
            style={{ fontWeight: 500, letterSpacing: "0.18em" }}
          >
            {LOCKUP_DESCRIPTOR}
          </span>
        )}
        <MarketClocks tone={tone} className="mt-1" />
      </span>
    </span>
  );
}

import { useId } from "react";

import { cn } from "@/lib/utils";
import { SPARKLE_PATH } from "./logo-geometry";

export function MarketClocks({
  tone = "brand",
  className,
}: {
  tone?: "brand" | "white" | "navy" | "mono";
  className?: string;
}) {
  const gid = useId().replace(/:/g, "");
  const onWhite = tone === "white";
  const onMono = tone === "mono";

  return (
    <span
      className={cn(
        "market-clocks",
        onWhite && "market-clocks--on-dark",
        className,
      )}
      aria-hidden
    >
      <span
        className={cn(
          "market-clocks-place market-clocks-place--au",
          onWhite
            ? "text-white/80"
            : onMono
              ? "text-current opacity-70"
              : "text-brand-blue",
        )}
      >
        Australia
      </span>

      <span className="market-clocks-bridge">
        <span className="market-clocks-rail market-clocks-rail--au" />
        <svg className="market-clocks-mark" viewBox="47 4 14 13" aria-hidden>
          <defs>
            <linearGradient
              id={gid}
              x1="47.5"
              y1="4"
              x2="60.5"
              y2="17"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0A4DCE" />
              <stop offset="100%" stopColor="#00C875" />
            </linearGradient>
          </defs>
          <path
            d={SPARKLE_PATH}
            fill={onWhite || onMono ? "currentColor" : `url(#${gid})`}
          />
        </svg>
        <span className="market-clocks-rail market-clocks-rail--nz" />
      </span>

      <span
        className={cn(
          "market-clocks-place market-clocks-place--nz",
          onWhite
            ? "text-white/80"
            : onMono
              ? "text-current opacity-70"
              : "text-brand-emerald",
        )}
      >
        New Zealand
      </span>
    </span>
  );
}

"use client";

import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SynergyMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

function AustraliaFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className={cn("block h-full w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0L30 15M30 0L0 15" stroke="#fff" strokeWidth="2.4" />
      <path d="M0 0L30 15M30 0L0 15" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M15 0V15M0 7.5H30" stroke="#fff" strokeWidth="4" />
      <path d="M15 0V15M0 7.5H30" stroke="#C8102E" strokeWidth="2" />
      <g fill="#fff" transform="translate(15 22)">
        <polygon points="0,-3.2 0.9,-1 3.2,-1 1.4,0.4 2,2.8 0,1.4 -2,2.8 -1.4,0.4 -3.2,-1 -0.9,-1" />
      </g>
      <g fill="#fff">
        <polygon points="42,5 42.5,6.2 43.8,6.2 42.8,7 43.1,8.3 42,7.6 40.9,8.3 41.2,7 40.2,6.2 41.5,6.2" />
        <polygon points="48,10 48.45,11.1 49.6,11.1 48.7,11.8 49,13 48,12.4 47,13 47.3,11.8 46.4,11.1 47.55,11.1" />
        <polygon points="46,16 46.5,17.2 47.8,17.2 46.8,18 47.1,19.3 46,18.6 44.9,19.3 45.2,18 44.2,17.2 45.5,17.2" />
        <polygon points="40,12 40.4,13 41.4,13 40.6,13.6 40.9,14.6 40,14.1 39.1,14.6 39.4,13.6 38.6,13 39.6,13" />
        <circle cx="44" cy="13.5" r="0.7" />
      </g>
    </svg>
  );
}

function NewZealandFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className={cn("block h-full w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0L30 15M30 0L0 15" stroke="#fff" strokeWidth="2.4" />
      <path d="M0 0L30 15M30 0L0 15" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M15 0V15M0 7.5H30" stroke="#fff" strokeWidth="4" />
      <path d="M15 0V15M0 7.5H30" stroke="#C8102E" strokeWidth="2" />
      {[
        [42, 6],
        [49, 10],
        [46, 17.5],
        [39, 12],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <polygon
            fill="#fff"
            points="0,-3 0.85,-0.95 3,-0.95 1.25,0.35 1.85,2.5 0,1.3 -1.85,2.5 -1.25,0.35 -3,-0.95 -0.85,-0.95"
          />
          <polygon
            fill="#C8102E"
            points="0,-2 0.55,-0.6 2,-0.6 0.85,0.25 1.25,1.7 0,0.9 -1.25,1.7 -0.85,0.25 -2,-0.6 -0.55,-0.6"
          />
        </g>
      ))}
    </svg>
  );
}

type Market = {
  country: "Australia" | "New Zealand";
  short: "AU" | "NZ";
  line: string;
  Flag: typeof AustraliaFlag;
  /** Main hub card — Adelaide (AU) or Auckland (NZ). */
  featured?: boolean;
};

/** Strict AU → NZ loop. Pair is repeated so the strip stays full while
 *  the order never breaks (Adelaide, Auckland, Adelaide, Auckland…). */
const PAIR: Market[] = [
  {
    country: "Australia",
    short: "AU",
    line: "Adelaide — Main Hub",
    Flag: AustraliaFlag,
    featured: true,
  },
  {
    country: "New Zealand",
    short: "NZ",
    line: "Auckland — Main Hub",
    Flag: NewZealandFlag,
    featured: true,
  },
];

const MARKETS: Market[] = [...PAIR, ...PAIR, ...PAIR, ...PAIR];

function MarketCard({ country, short, line, Flag, featured }: Market) {
  const isAuHub = featured && short === "AU";
  const isNzHub = featured && short === "NZ";
  const hubCity = isAuHub ? "Adelaide" : isNzHub ? "Auckland" : country;

  return (
    <div
      className={cn(
        "group mx-3 flex shrink-0 items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-all duration-500 sm:mx-4 sm:gap-5 sm:px-6 sm:py-4",
        featured
          ? isAuHub
            ? "border-2 border-brand-blue/50 bg-gradient-to-r from-blue-50 via-white to-emerald-50 shadow-lift ring-2 ring-brand-blue/15 hover:-translate-y-1 hover:border-brand-blue hover:shadow-[0_18px_40px_-18px_rgba(10,77,206,0.4)]"
            : "border-2 border-brand-emerald/50 bg-gradient-to-r from-emerald-50 via-white to-blue-50 shadow-lift ring-2 ring-brand-emerald/15 hover:-translate-y-1 hover:border-brand-emerald hover:shadow-[0_18px_40px_-18px_rgba(0,200,117,0.45)]"
          : "border border-navy-900/8 bg-white shadow-soft hover:-translate-y-0.5 hover:border-brand-blue/25 hover:shadow-card",
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-md",
          featured
            ? "h-11 w-[5.25rem] sm:h-12 sm:w-24"
            : "h-9 w-16 ring-1 ring-navy-900/10 sm:h-10 sm:w-[4.5rem]",
          isAuHub && "ring-2 ring-brand-blue/40",
          isNzHub && "ring-2 ring-brand-emerald/40",
        )}
      >
        <Flag />
      </div>

      <div className="flex min-w-0 flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "font-display font-bold tracking-wide whitespace-nowrap",
              featured
                ? "text-[0.9375rem] text-navy-950 sm:text-base"
                : "text-sm text-navy-900",
            )}
          >
            {hubCity}
          </span>
          <span
            className={cn(
              "rounded-md px-1.5 py-0.5 text-[0.5625rem] font-bold tracking-[0.14em]",
              isAuHub
                ? "bg-brand-blue text-white"
                : isNzHub
                  ? "bg-brand-emerald text-navy-950"
                  : short === "AU"
                    ? "bg-blue-50 text-brand-blue"
                    : "bg-emerald-50 text-brand-emerald",
            )}
          >
            {isAuHub ? "AU HUB" : isNzHub ? "NZ HUB" : short}
          </span>
        </div>
        <span
          className={cn(
            "tracking-wide whitespace-nowrap uppercase",
            isAuHub
              ? "text-[0.6875rem] font-semibold text-brand-blue"
              : isNzHub
                ? "text-[0.6875rem] font-semibold text-brand-emerald"
                : "text-[0.6875rem] text-navy-400",
          )}
        >
          {isAuHub
            ? "Australia · Main Office"
            : isNzHub
              ? "New Zealand · Main Office"
              : line}
        </span>
      </div>

      <span
        className={cn(
          "hidden h-8 w-px sm:block",
          isAuHub
            ? "bg-brand-blue/25"
            : isNzHub
              ? "bg-brand-emerald/25"
              : "bg-navy-900/8",
        )}
        aria-hidden
      />

      <div className="flex items-center gap-2">
        <SynergyMark tone="brand" className={featured ? "h-8" : "h-7"} />
        <span
          className={cn(
            "hidden font-display font-bold tracking-[0.08em] sm:inline",
            featured ? "text-[0.8125rem] text-navy-900" : "text-xs text-navy-800",
          )}
        >
          SYNERGY
        </span>
      </div>
    </div>
  );
}

/** Single-line AU ↔ NZ flag + logo marquee under the hero. */
export function TrustedBy() {
  return (
    <section
      id="markets"
      className="relative overflow-hidden border-y border-navy-900/6 bg-white py-12 sm:py-14 lg:py-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(10,77,206,0.04),transparent_50%),radial-gradient(ellipse_at_80%_100%,rgba(0,200,117,0.04),transparent_50%)]"
      />

      <div className="container-page relative mb-8 sm:mb-10">
        <Reveal>
          <p className="text-center text-eyebrow uppercase text-brand-blue">
            Australia & New Zealand
          </p>
        </Reveal>
      </div>

      <Marquee speed={36}>
        {MARKETS.map((market, i) => (
          <MarketCard key={`${market.short}-${i}`} {...market} />
        ))}
      </Marquee>
    </section>
  );
}

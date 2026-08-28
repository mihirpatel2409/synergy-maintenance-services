"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { industries } from "@/lib/content/industries";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const AUTO_MS = 5200;

/**
 * Full-viewport sector portfolio — fills phone, tablet, laptop, ultrawide.
 */
export function Industries({
  offsetHeader = false,
}: {
  /** Reserve space for fixed site header (e.g. /industries page). */
  offsetHeader?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const industry = industries[active] ?? industries[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % industries.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="industries"
      className={cn(
        "screen-panel relative bg-navy-950",
        offsetHeader && "pt-[max(4.5rem,env(safe-area-inset-top))]",
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-bleed photo */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={industry.slug}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={industry.photo}
              alt={industry.photoAlt}
              fill
              priority={active === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(160deg,rgb(4_16_31/0.88)_0%,rgb(4_16_31/0.5)_45%,rgb(4_16_31/0.78)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/45"
        />
      </div>

      <div className="container-page relative flex min-h-0 flex-1 flex-col py-8 pt-[max(1.75rem,env(safe-area-inset-top))] pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:py-10 md:py-12 lg:py-14 xl:py-16">
        {/* Heading */}
        <div className="flex shrink-0 items-end justify-between gap-4">
          <div className="min-w-0 max-w-2xl">
            <p className="font-mono text-[0.65rem] tracking-[0.28em] text-brand-emerald uppercase sm:text-[0.7rem]">
              Industries
            </p>
            <h2 className="mt-1.5 font-editorial text-[clamp(1.25rem,0.9rem+1.3vw,2.15rem)] leading-[1.15] tracking-[-0.02em] text-white sm:mt-2">
              Sectors where the standard{" "}
              <span className="text-gradient-brand">is not negotiable</span>
            </h2>
          </div>
          <p className="hidden shrink-0 font-mono text-[0.7rem] tracking-[0.18em] text-white/40 uppercase sm:block">
            <span className="text-white">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="mx-2 text-white/25">/</span>
            {String(industries.length).padStart(2, "0")}
          </p>
        </div>

        {/* Active sector — sits under heading with modest gap */}
        <div className="mt-6 max-w-3xl shrink-0 sm:mt-7 md:mt-8 lg:mt-9 [@media(max-height:700px)]:mt-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={industry.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {industry.stat && (
                <p className="mb-2.5 inline-flex items-baseline gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-md sm:mb-3">
                  <span className="font-display text-base font-bold text-brand-emerald sm:text-lg">
                    {industry.stat.value}
                  </span>
                  <span className="text-[0.6rem] tracking-[0.14em] text-white/60 uppercase">
                    {industry.stat.label}
                  </span>
                </p>
              )}

              <h3 className="font-editorial text-[clamp(2rem,1rem+4.2vw,5.25rem)] leading-[0.94] tracking-[-0.02em] text-white [@media(max-height:700px)]:text-[clamp(1.75rem,1rem+2.8vw,3rem)]">
                {industry.name}
              </h3>

              <p className="mt-2.5 line-clamp-2 max-w-lg text-sm leading-relaxed text-white/70 sm:mt-3 sm:line-clamp-3 sm:text-[0.95rem] md:text-base [@media(max-height:700px)]:line-clamp-2">
                {industry.detail.headline}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-950 transition-transform duration-300 hover:scale-[1.03] sm:px-5 sm:py-2.5"
                >
                  Enter {industry.name}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/industries"
                  className="text-sm font-medium text-white/55 transition-colors hover:text-white"
                >
                  All sectors
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Film strip pinned to bottom of the viewport */}
        <div className="mt-auto shrink-0 pt-5 sm:pt-6">
          {!paused && (
            <motion.div
              key={`prog-${active}`}
              aria-hidden
              className="mb-2.5 h-[2px] origin-left bg-gradient-to-r from-brand-emerald via-brand-accent to-brand-blue"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
            />
          )}

          <div
            role="listbox"
            aria-label="Industry sectors"
            className="flex gap-1.5 overflow-x-auto overscroll-x-contain pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-2 md:gap-2.5 [&::-webkit-scrollbar]:hidden"
          >
            {industries.map((item, index) => {
              const isActive = active === index;
              return (
                <button suppressHydrationWarning
                  key={item.slug}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => setActive(index)}
                  className={cn(
                    "group relative h-14 w-[5.5rem] shrink-0 overflow-hidden rounded-lg sm:h-16 sm:w-24 sm:rounded-xl md:h-[4.75rem] md:w-[7.75rem] lg:h-20 lg:w-32",
                    "transition-all duration-300",
                    isActive
                      ? "ring-2 ring-brand-emerald ring-offset-2 ring-offset-navy-950"
                      : "ring-1 ring-white/15 opacity-75 hover:opacity-100",
                  )}
                >
                  <Image
                    src={item.photo}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-transparent" />
                  <span className="absolute inset-x-1.5 bottom-1 truncate text-left font-editorial text-[0.65rem] leading-none text-white sm:inset-x-2 sm:bottom-1.5 sm:text-[0.75rem]">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

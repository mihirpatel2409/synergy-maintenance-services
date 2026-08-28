"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section";
import { aboutPhotos, timeline } from "@/lib/content/company";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Night timeline — sticky year chapter with scroll-driven active state.
 */
export function AboutTimeline() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (!top) return;
        const index = Number((top.target as HTMLElement).dataset.index);
        if (!Number.isNaN(index)) setActive(index);
      },
      { rootMargin: "-28% 0px -42% 0px", threshold: [0.15, 0.4, 0.65] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const current = timeline[active] ?? timeline[0];

  return (
    <section className="about-timeline relative isolate overflow-hidden bg-[var(--about-ink)] py-section text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_8%,rgb(57_182_255/0.14),transparent_42%),radial-gradient(ellipse_at_88%_92%,rgb(10_77_206/0.22),transparent_48%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 left-1/4 h-[26rem] w-[26rem] rounded-full bg-brand-accent/10"
      />

      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow tone="sapphire">How we got here</Eyebrow>
              <h2 className="mt-5 font-editorial text-[clamp(2rem,1.15rem+2.6vw,3.35rem)] leading-[1.04] tracking-[-0.02em] text-white">
                From a single contract to{" "}
                <span className="text-gradient-sapphire">AU + NZ delivery</span>
              </h2>
              <p className="mt-5 max-w-md text-lead text-white/55">
                Growth measured in capability — transport windows, clinical
                standards, national account structures — not just headcount.
              </p>
            </Reveal>

            <div className="mt-10 hidden lg:block">
              <div className="about-sticky-panel relative overflow-hidden rounded-[1.75rem] ring-1 ring-brand-accent/20">
                <div className="about-timeline-dual">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={aboutPhotos.squeegee.src}
                      alt={aboutPhotos.squeegee.alt}
                      fill
                      sizes="28vw"
                      className="object-cover object-[center_35%]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-[var(--about-ink)]/88 via-[var(--about-ink)]/18 to-brand-blue/15"
                    />
                  </div>
                  <div className="relative hidden min-h-0 overflow-hidden xl:block">
                    <Image
                      src={aboutPhotos.supplies.src}
                      alt={aboutPhotos.supplies.alt}
                      fill
                      sizes="14vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-[var(--about-ink)]/70 via-transparent to-transparent"
                    />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.year}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <p className="font-display text-4xl font-bold tracking-tight text-brand-accent">
                        {current.year}
                      </p>
                      <p className="mt-2 font-editorial text-xl text-white">
                        {current.title}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <ol className="about-timeline-rail relative space-y-0">
            <div
              aria-hidden
              className="about-timeline-spine absolute top-2 bottom-2 left-[0.4rem] w-px"
            />
            {timeline.map((entry, index) => {
              const isActive = active === index;
              return (
                <li
                  key={entry.year}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  data-index={index}
                  className={cn(
                    "group relative grid grid-cols-[1.25rem_1fr] gap-5 py-6 transition-opacity duration-500 sm:gap-7 sm:py-8",
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-85",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-1.5 h-3.5 w-3.5 rounded-full border-2 bg-[var(--about-ink)] transition-all duration-500",
                      isActive
                        ? "scale-125 border-brand-accent bg-brand-accent shadow-[0_0_0_6px_rgb(57_182_255/0.18)]"
                        : "border-brand-accent/45 group-hover:border-brand-accent/80",
                    )}
                  />
                  <div className="about-timeline-item border-b border-white/[0.07] pb-6 sm:pb-8">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span
                        className={cn(
                          "font-display text-2xl font-bold transition-colors duration-500",
                          isActive ? "text-brand-accent" : "text-white/35",
                        )}
                      >
                        {entry.year}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                        {entry.title}
                      </h3>
                    </div>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/50 sm:text-[0.9375rem]">
                      {entry.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

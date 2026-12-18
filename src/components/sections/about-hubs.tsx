"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section";
import { aboutHubs } from "@/lib/content/company";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Hub spotlight — interactive AU / NZ editorial plane (interaction justifies the control).
 */
export function AboutHubs() {
  const [active, setActive] = useState(0);
  const hub = aboutHubs[active] ?? aboutHubs[0];

  return (
    <section className="about-hubs relative isolate overflow-hidden bg-[var(--about-ink)] pt-10 pb-section text-white sm:pt-12 md:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgb(57_182_255/0.14),transparent_46%),radial-gradient(ellipse_at_90%_85%,rgb(10_77_206/0.24),transparent_52%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 h-[30rem] w-[30rem] rounded-full bg-brand-blue/18"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Reveal className="max-w-2xl">
            <Eyebrow tone="sapphire">Where we lead from</Eyebrow>
            <h2 className="mt-5 font-editorial text-[clamp(2.25rem,1.2rem+3vw,4rem)] leading-[1.02] tracking-[-0.02em] text-white">
              Adelaide head office.{" "}
              <span className="text-gradient-sapphire">Auckland hub.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lead text-white/55">
              One operating standard across both markets — local crews, shared
              governance, a single account conversation for multi-site portfolios.
            </p>
          </Reveal>

          <Reveal delay={100} className="flex shrink-0 gap-2">
            {aboutHubs.map((item, index) => {
              const isActive = active === index;
              return (
                <button
                  key={item.short}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActive(index)}
                  className={cn(
                    "relative min-w-[5.5rem] overflow-hidden rounded-xl px-5 py-3 text-left transition-colors duration-300",
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-transparent text-white/45 hover:text-white/75",
                  )}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-hub-tab"
                      className="absolute inset-0 rounded-xl ring-1 ring-brand-accent/35"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative font-display text-sm font-bold tracking-[0.18em]">
                    {item.short}
                  </span>
                  <span className="relative mt-0.5 block text-[0.65rem] tracking-[0.12em] uppercase opacity-70">
                    {item.city}
                  </span>
                </button>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={140} className="mt-10 sm:mt-12">
          <article className="about-hub-spotlight group relative isolate min-h-[24rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[32rem]">
            <motion.div
              key={hub.short}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={hub.photo.src}
                alt={hub.photo.alt}
                fill
                sizes="100vw"
                className={
                  active === 0
                    ? "object-cover object-[center_40%]"
                    : "object-cover object-[center_35%]"
                }
                priority={active === 0}
              />
            </motion.div>
            <div aria-hidden className="about-hub-overlay absolute inset-0" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-50"
            />

            <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-10 lg:p-12">
              <AnimateHubCopy hub={hub} />
            </div>
          </article>
        </Reveal>

        <Reveal delay={200} className="mt-10 flex flex-wrap gap-4 sm:mt-12">
          <Button href="/contact" variant="primary" withArrow>
            Contact head office
          </Button>
          <Button href="/services" variant="ghost" withArrow>
            Explore services
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function AnimateHubCopy({
  hub,
}: {
  hub: (typeof aboutHubs)[number];
}) {
  return (
    <motion.div
      key={hub.short}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="max-w-xl"
    >
      <div className="flex items-center gap-3">
        <span className="font-display text-sm font-bold tracking-[0.2em] text-brand-accent">
          {hub.short}
        </span>
        <span className="h-px w-8 bg-brand-accent/35" aria-hidden />
        <span className="text-xs tracking-[0.14em] text-white/55 uppercase">
          {hub.role}
        </span>
      </div>
      <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
        {hub.city}
      </h3>
      <p className="mt-1 text-sm text-white/55">{hub.region}</p>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-[0.9375rem]">
        {hub.body}
      </p>
    </motion.div>
  );
}

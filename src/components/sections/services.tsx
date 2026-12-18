"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { TiltCard } from "@/components/ui/tilt-card";
import { overviewServices as services } from "@/lib/content/services";
import { cn } from "@/lib/utils";

const AUTO_MS = 4800;
const EASE = [0.16, 1, 0.3, 1] as const;

export function Services() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const service = services[active] ?? services[0];

  const scrollRowIntoRail = useCallback((index: number, smooth: boolean) => {
    const root = listRef.current;
    if (!root) return;
    const row = root.querySelector<HTMLElement>(
      `[data-service-index="${index}"]`,
    );
    if (!row) return;

    const rowTop = row.offsetTop;
    const rowBottom = rowTop + row.offsetHeight;
    const viewTop = root.scrollTop;
    const viewBottom = viewTop + root.clientHeight;
    const pad = 12;
    const maxTop = Math.max(0, root.scrollHeight - root.clientHeight);

    let nextTop = viewTop;
    if (rowTop < viewTop + pad) {
      nextTop = rowTop - pad;
    } else if (rowBottom > viewBottom - pad) {
      nextTop = rowBottom - root.clientHeight + pad;
    } else {
      return;
    }

    root.scrollTo({
      top: Math.min(maxTop, Math.max(0, nextTop)),
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  const selectService = useCallback(
    (index: number, smooth = true) => {
      if (index < 0 || index >= services.length) return;
      setActive(index);
      scrollRowIntoRail(index, smooth);
    },
    [scrollRowIntoRail],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setActive((i) => {
        const next = (i + 1) % services.length;
        requestAnimationFrame(() => scrollRowIntoRail(next, false));
        return next;
      });
    }, AUTO_MS);

    return () => window.clearInterval(id);
  }, [paused, scrollRowIntoRail]);

  return (
    <Section id="services" tone="muted" className="overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-brand-blue/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[22rem] w-[22rem] rounded-full bg-brand-emerald/10 blur-[110px]"
      />

      <div className="container-page relative">
        <SectionHeading
          className="gap-6 sm:gap-8 lg:gap-10 lg:items-end"
          eyebrow="What We Do"
          title={
            <>
              {services.length} services,{" "}
              <span className="text-gradient-brand">one accountable partner</span>
            </>
          }
          description="Pick a service — everything still runs under one contract, one account manager and one set of quality standards."
          aside={
            <Button href="/services" variant="outline" withArrow>
              View all services
            </Button>
          }
        />

        <Reveal delay={100}>
          <div
            className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:gap-6 md:mt-14 lg:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-8 xl:mt-20"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setPaused(false);
              }
            }}
          >
            {/* Same height as the image card: don't let the list grow the row. */}
            <div className="relative flex max-h-[min(22rem,48vh)] flex-col overflow-hidden rounded-card-lg border border-navy-900/8 bg-white/70 shadow-soft backdrop-blur-sm lg:h-0 lg:min-h-full lg:max-h-none">
              <div className="flex shrink-0 items-center justify-between border-b border-navy-900/6 px-4 py-3 sm:px-5 sm:py-3.5">
                <span className="text-eyebrow text-navy-400 uppercase">
                  Service index
                </span>
                <span className="font-display text-sm font-bold tabular-nums text-navy-900">
                  {String(active + 1).padStart(2, "0")}
                  <span className="text-navy-300">
                    {" "}
                    / {String(services.length).padStart(2, "0")}
                  </span>
                </span>
              </div>

              <div
                ref={listRef}
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-1.5 [scrollbar-width:thin] sm:py-2"
                role="listbox"
                aria-label="Services"
                aria-activedescendant={`service-option-${active}`}
                onWheel={(e) => {
                  // Keep wheel scrolling inside the index (don't bubble to page)
                  e.stopPropagation();
                }}
              >
                {services.map((item, index) => {
                  const isActive = index === active;
                  return (
                    <button
                      suppressHydrationWarning
                      key={item.slug}
                      id={`service-option-${index}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-service-index={index}
                      onClick={() => selectService(index)}
                      onMouseEnter={() => selectService(index, false)}
                      className={cn(
                        "group/row relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-250",
                        isActive ? "text-white" : "hover:bg-blue-50/80",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="service-active"
                          className="absolute inset-0 rounded-2xl bg-navy-900"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 38,
                            mass: 0.7,
                          }}
                        />
                      )}

                      <span
                        className={cn(
                          "relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors duration-250",
                          isActive
                            ? "bg-white/10 text-brand-emerald"
                            : "bg-blue-50 text-brand-blue group-hover/row:bg-brand-blue group-hover/row:text-white",
                        )}
                      >
                        <item.icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>

                      <span className="relative z-10 min-w-0 flex-1">
                        <span
                          className={cn(
                            "block truncate text-sm font-semibold",
                            isActive ? "text-white" : "text-navy-900",
                          )}
                        >
                          {item.title}
                        </span>
                        {item.featured && (
                          <span
                            className={cn(
                              "mt-0.5 block text-[0.65rem] font-semibold tracking-wide uppercase",
                              isActive ? "text-brand-emerald" : "text-brand-blue",
                            )}
                          >
                            Featured
                          </span>
                        )}
                      </span>

                      <span
                        className={cn(
                          "relative z-10 text-[0.65rem] font-semibold tabular-nums",
                          isActive ? "text-white/40" : "text-navy-300",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="shrink-0 border-t border-navy-900/6 px-4 py-2.5 sm:px-5 sm:py-3">
                <div className="h-0.5 overflow-hidden rounded-full bg-navy-900/8">
                  <motion.div
                    key={`${active}-${paused}`}
                    className="h-full origin-left bg-gradient-to-r from-brand-blue to-brand-emerald"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0 : 1 }}
                    transition={{
                      duration: paused ? 0.2 : AUTO_MS / 1000,
                      ease: "linear",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Spotlight stage */}
            <TiltCard
              className="flex h-full min-h-[22rem] flex-col touch-pan-y sm:min-h-[24rem] lg:min-h-[30rem] xl:min-h-[32rem]"
              intensity={5}
            >
              <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-card-lg gradient-ring bg-navy-900 p-5 text-white shadow-lift sm:p-6 md:p-8 lg:p-9">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`bg-${service.slug}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={service.photo ?? `/art/${service.art}.svg`}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                      priority={active < 3}
                    />
                  </motion.div>
                </AnimatePresence>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/85 to-navy-950/45"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-brand-blue/20 blur-[80px]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-brand-emerald/15 blur-[90px]"
                />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="relative flex h-full flex-col"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-brand-emerald shadow-[0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-sm">
                        <service.icon className="h-7 w-7" strokeWidth={1.8} />
                      </span>
                      <span className="font-display text-5xl leading-none font-bold text-white/15 sm:text-6xl">
                        {String(active + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-display-sm text-white drop-shadow-sm sm:mt-6 lg:mt-7">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-3.5 sm:text-[0.95rem]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 sm:mt-6 sm:space-y-2.5 lg:mt-7">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-white/80"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                            strokeWidth={3}
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6 sm:pt-8 lg:pt-9">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group/cta inline-flex items-center gap-2 rounded-pill bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-transform duration-400 hover:-translate-y-0.5"
                      >
                        Explore {service.title}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-400 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TiltCard>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

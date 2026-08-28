"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Star } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/lib/content/company";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
/** Auto-advance interval — single clock drives both progress + slide change. */
const AUTO_MS = 4000;

const SIGNAL = [
  { band: "Property", code: "NB-11" },
  { band: "Transport", code: "SR-04" },
  { band: "Healthcare", code: "MH-02" },
  { band: "Retail", code: "HP-09" },
  { band: "Civic", code: "CP-07" },
  { band: "Emergency", code: "KE-01" },
] as const;

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  /** Bumped on manual select so re-clicking the same index restarts the cycle. */
  const [cycle, setCycle] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);

  const current = testimonials[active] ?? testimonials[0];
  const meta = SIGNAL[active] ?? SIGNAL[0];
  const total = testimonials.length;
  const holding = paused;

  pausedRef.current = paused;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const select = useCallback((index: number) => {
    setActive(index);
    setCycle((c) => c + 1);
  }, []);

  // Single rAF clock: advances every AUTO_MS. Hover/focus sets pausedRef so
  // elapsed freezes; leaving resumes from remaining time (does not reset).
  useEffect(() => {
    let raf = 0;
    let elapsed = 0;
    let last = performance.now();

    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(0)";
    }

    const tick = (now: number) => {
      const delta = now - last;
      last = now; // always advance `last` so pause duration is not added to elapsed

      const run =
        !pausedRef.current && inViewRef.current && !document.hidden;

      if (run) {
        elapsed += delta;
        if (elapsed >= AUTO_MS) {
          if (progressRef.current) {
            progressRef.current.style.transform = "scaleX(1)";
          }
          setActive((i) => (i + 1) % total);
          return;
        }
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${elapsed / AUTO_MS})`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, cycle, total]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative isolate overflow-x-clip bg-[#07131f] py-16 text-white sm:py-20 md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      {/* Unique field — signal grid + shear wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgb(0_200_117/0.16),transparent_35%),radial-gradient(ellipse_at_10%_90%,rgb(10_77_206/0.22),transparent_40%)]" />
        <div className="absolute inset-y-0 left-[38%] hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
        <div className="absolute -top-24 -right-16 h-[28rem] w-[28rem] rotate-12 rounded-[3rem] border border-white/5 bg-white/[0.02]" />
        <div className="absolute bottom-0 left-0 font-display text-[min(42vw,22rem)] leading-none font-bold tracking-[-0.08em] text-white/[0.03] select-none">
          {String(active + 1).padStart(2, "0")}
        </div>
      </div>

      <div className="container-page relative min-w-0">
        {/* Header strip — not a centered hero block */}
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-white/10 pb-6">
          <Reveal>
            <div>
              <p className="font-mono text-[0.65rem] tracking-[0.28em] text-brand-emerald uppercase">
                Client Feedback // Live Signal
              </p>
              <h2 className="mt-3 max-w-md font-display text-[clamp(1.7rem,1.1rem+2vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.035em]">
                95% retention is a number.{" "}
                <span className="font-editorial font-normal italic text-brand-accent">
                  This is the feed.
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col items-end gap-3 text-right">
              <div className="inline-flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3 w-3 fill-brand-emerald text-brand-emerald"
                  />
                ))}
                <span className="ml-1 font-display text-sm font-bold">4.6</span>
                <span className="text-xs text-white/35">/ 90+</span>
              </div>
              <p className="max-w-[14rem] text-[0.7rem] leading-snug text-white/35">
                Placeholders pending sign-off. Themes are real.
              </p>
              <span
                className={cn(
                  "inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase",
                  holding ? "text-white/40" : "text-brand-emerald",
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    holding
                      ? "bg-white/35"
                      : "bg-brand-emerald shadow-[0_0_12px_rgb(0_200_117/0.8)]",
                  )}
                />
                {holding ? "SIGNAL HOLD" : "AUTO SCAN"}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Main unique composition */}
        <div className="mt-10 grid min-w-0 gap-10 lg:mt-12 lg:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-12">
          {/* Vertical film perforations / index dial */}
          <Reveal delay={100} className="hidden min-w-0 lg:block">
            <div
              role="tablist"
              aria-label="Review index"
              className="flex h-full flex-col justify-between py-2"
            >
              {testimonials.map((item, index) => {
                const isActive = active === index;
                return (
                  <button
                    suppressHydrationWarning
                    key={item.company}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => select(index)}
                    className="group relative flex items-center gap-3 py-1 text-left"
                  >
                    <span
                      className={cn(
                        "h-px transition-all duration-500",
                        isActive
                          ? "w-8 bg-brand-emerald"
                          : "w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/40",
                      )}
                    />
                    <span
                      className={cn(
                        "font-mono text-[0.7rem] tracking-widest transition-colors duration-300",
                        isActive
                          ? "text-white"
                          : "text-white/25 group-hover:text-white/55",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Quote stage */}
          <Reveal delay={140} className="min-w-0">
            <div className="relative min-h-[22rem] overflow-hidden sm:min-h-[24rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: 24 }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, x: 0 }
                  }
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -16 }
                  }
                  transition={{
                    duration: reduceMotion ? 0.2 : 0.45,
                    ease: EASE,
                  }}
                  className="absolute inset-0 flex flex-col"
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[0.62rem] tracking-[0.2em] text-white/40 uppercase">
                    <span className="text-brand-accent">{meta.band}</span>
                    <span aria-hidden className="text-white/20">
                      ·
                    </span>
                    <span>{meta.code}</span>
                    <span aria-hidden className="text-white/20">
                      ·
                    </span>
                    <span>{current.source}</span>
                  </div>

                  <blockquote className="mt-8 flex-1">
                    <p className="max-w-xl font-editorial text-[clamp(1.45rem,1.05rem+1.5vw,2.15rem)] leading-[1.35] text-white">
                      {current.quote}
                    </p>
                  </blockquote>

                  {current.source === "Video" && current.videoLabel && (
                    <button
                      suppressHydrationWarning
                      type="button"
                      className="mt-6 inline-flex w-fit items-center gap-2.5 border border-white/12 bg-white/5 px-3 py-2 text-left text-xs font-semibold tracking-wide text-white/75 transition-colors hover:border-brand-emerald/40 hover:text-white"
                    >
                      <Play className="h-3.5 w-3.5 fill-brand-emerald text-brand-emerald" />
                      {current.videoLabel}
                    </button>
                  )}

                  <footer className="mt-8 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                    <div>
                      <cite className="block font-display text-base font-semibold not-italic tracking-tight">
                        {current.author}
                      </cite>
                      <p className="mt-1 text-xs text-white/40">
                        {current.role} — {current.company}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className="font-display text-4xl font-bold tracking-tight text-brand-emerald/80 sm:text-5xl"
                    >
                      {current.company.charAt(0)}
                    </span>
                  </footer>
                </motion.div>
              </AnimatePresence>

              {/* Progress — driven by the same rAF clock (not CSS animationend) */}
              {!reduceMotion && (
                <div className="absolute right-0 bottom-0 left-0 h-[2px] overflow-hidden bg-white/8">
                  <span
                    ref={progressRef}
                    className="testimonials-auto-progress absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-brand-blue via-brand-accent to-brand-emerald"
                  />
                </div>
              )}
            </div>
          </Reveal>

          {/* Side dossier cards — unique stacked peeks */}
          <Reveal delay={180} className="hidden min-w-0 lg:block">
            <div className="relative h-full min-h-[22rem] overflow-hidden">
              {testimonials.map((item, index) => {
                const offset = (index - active + total) % total;
                const visible = offset < 3;
                if (!visible) return null;
                const isFront = offset === 0;
                return (
                  <button
                    suppressHydrationWarning
                    key={item.company}
                    type="button"
                    onClick={() => select(index)}
                    className={cn(
                      "absolute inset-x-0 rounded-2xl border p-5 text-left transition-all duration-500",
                      isFront
                        ? "z-30 border-brand-emerald/30 bg-[#0c1c2e] shadow-[0_30px_60px_-40px_rgb(0_0_0/0.8)]"
                        : "border-white/10 bg-[#0a1826]/80 backdrop-blur-sm",
                    )}
                    style={{
                      top: `${offset * 2.6}rem`,
                      transform: `scale(${1 - offset * 0.04})`,
                      opacity: 1 - offset * 0.22,
                    }}
                  >
                    <p className="font-mono text-[0.6rem] tracking-[0.18em] text-white/35 uppercase">
                      {(SIGNAL[index] ?? SIGNAL[0]).band}
                    </p>
                    <p className="mt-2 font-display text-sm font-semibold tracking-tight">
                      {item.company}
                    </p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/45">
                      {item.quote}
                    </p>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Mobile selector + auto ticker */}
        <div className="mt-10 min-w-0 lg:mt-12">
          {/* Horizontal chips: overflow-y-hidden so this isn't a Lenis scroll trap. */}
          <div
            role="tablist"
            aria-label="Client reviews"
            className="testimonials-mobile-rail edge-fade-x flex max-w-full gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((item, index) => (
              <button
                suppressHydrationWarning
                key={item.company}
                type="button"
                role="tab"
                aria-selected={active === index}
                onClick={() => select(index)}
                className={cn(
                  "shrink-0 border px-3.5 py-2 font-mono text-[0.65rem] tracking-[0.14em] uppercase transition-colors",
                  active === index
                    ? "border-brand-emerald/40 bg-brand-emerald/10 text-brand-emerald"
                    : "border-white/10 text-white/40",
                )}
              >
                {String(index + 1).padStart(2, "0")} {item.company.split(" ")[0]}
              </button>
            ))}
          </div>

          <div
            aria-hidden
            className="testimonials-ticker-wrap mt-8 max-w-full min-w-0 overflow-x-clip border-y border-white/8 py-3"
          >
            <div className="testimonials-ticker pointer-events-none flex w-max gap-10 whitespace-nowrap">
              {[...testimonials, ...testimonials].map((item, index) => (
                <span
                  key={`${item.company}-${index}`}
                  className="font-mono text-[0.65rem] tracking-[0.22em] text-white/30 uppercase"
                >
                  {item.company}
                  <span className="mx-3 text-brand-emerald/50">◆</span>
                  {item.source}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

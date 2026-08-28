"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { heroBadges, heroStats } from "@/lib/content/company";

const EASE = [0.16, 1, 0.3, 1] as const;

type HeroTile = {
  src: string;
  label: string;
  className: string;
  sizes: string;
  featured?: boolean;
  /** Live muted loop from public/hero. */
  video?: string;
  /** Portrait clips in landscape cells — keep object-cover, bias the crop. */
  videoFit?: string;
};

/** Collage stays 9 tiles; every tile plays a muted loop from public/hero. */
const HERO_COLLAGE: HeroTile[] = [
  {
    src: "/hero/office-cleaning-poster.jpg",
    video: "/hero/office-cleaning.mp4?v=4",
    label: "Office cleaning",
    className: "hero-tile hero-tile--a hero-tile--video",
    featured: true,
    videoFit: "object-[center_30%]",
    sizes: "(max-width: 1024px) 50vw, 28vw",
  },
  {
    src: "/hero/windows-cleaning-poster.jpg",
    video: "/hero/windows-cleaning.mp4?v=2",
    label: "Windows",
    className: "hero-tile hero-tile--b hero-tile--video",
    videoFit: "object-[center_30%]",
    sizes: "(max-width: 1024px) 50vw, 18vw",
  },
  {
    src: "/hero/healthcare-cleaning-poster.jpg",
    video: "/hero/healthcare-cleaning.mp4",
    label: "Healthcare",
    className: "hero-tile hero-tile--c hero-tile--video",
    sizes: "(max-width: 1024px) 33vw, 18vw",
  },
  {
    src: "/hero/commercial-cleaning-poster.jpg",
    video: "/hero/commercial-cleaning.mp4?v=2",
    label: "Commercial",
    className: "hero-tile hero-tile--d hero-tile--video",
    sizes: "(max-width: 1024px) 50vw, 28vw",
  },
  {
    src: "/hero/sanitise-cleaning-poster.jpg",
    video: "/hero/sanitise-cleaning.mp4",
    label: "Sanitise",
    className: "hero-tile hero-tile--e hero-tile--video",
    sizes: "(max-width: 1024px) 33vw, 16vw",
  },
  {
    src: "/hero/industrial-cleaning-poster.jpg",
    video: "/hero/industrial-cleaning.mp4",
    label: "Industrial",
    className: "hero-tile hero-tile--f hero-tile--video",
    sizes: "(max-width: 1024px) 33vw, 16vw",
  },
  {
    src: "/hero/carpet-cleaning-poster.jpg",
    video: "/hero/carpet-cleaning.mp4",
    label: "Carpet",
    className: "hero-tile hero-tile--g hero-tile--video",
    sizes: "(max-width: 1024px) 33vw, 16vw",
  },
  {
    src: "/hero/pressure-cleaning-poster.jpg",
    video: "/hero/pressure-cleaning.mp4",
    label: "Pressure",
    className: "hero-tile hero-tile--h hero-tile--video",
    sizes: "(max-width: 1024px) 40vw, 16vw",
  },
  {
    src: "/hero/glass-cleaning-poster.jpg",
    video: "/hero/glass-cleaning.mp4",
    label: "Glass",
    className: "hero-tile hero-tile--i hero-tile--video",
    videoFit: "object-[center_30%]",
    sizes: "(max-width: 1024px) 60vw, 16vw",
  },
];

function HeroCollage({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const videos = Array.from(root.querySelectorAll("video"));
    if (!videos.length) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const retryTimers: number[] = [];

    const pauseAll = () => {
      videos.forEach((video) => {
        video.pause();
        video.removeAttribute("autoplay");
      });
    };

    const playAll = () => {
      videos.forEach((video) => {
        video.muted = true;
        video.playsInline = true;
        video.setAttribute("autoplay", "");

        const retryOnce = () => {
          void video.play().catch((err) => {
            console.warn(
              "Hero collage video failed to play:",
              video.currentSrc || video.src,
              err,
            );
          });
        };

        void video.play().catch(() => {
          retryTimers.push(window.setTimeout(retryOnce, 280));
        });
      });
    };

    const applyMotionPreference = () => {
      if (motionQuery.matches) {
        pauseAll();
      } else {
        playAll();
      }
    };

    // Start immediately so playback is not gated on a late IntersectionObserver.
    applyMotionPreference();

    const io = new IntersectionObserver(
      ([entry]) => {
        if (motionQuery.matches) {
          pauseAll();
          return;
        }
        if (entry?.isIntersecting) {
          playAll();
        } else {
          videos.forEach((video) => video.pause());
        }
      },
      { threshold: 0.12, rootMargin: "80px 0px" },
    );

    io.observe(root);
    motionQuery.addEventListener("change", applyMotionPreference);

    return () => {
      motionQuery.removeEventListener("change", applyMotionPreference);
      io.disconnect();
      retryTimers.forEach((id) => window.clearTimeout(id));
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <div ref={rootRef} className={`hero-collage relative h-full w-full ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[3px] z-20 rounded-[1.15rem] ring-1 ring-navy-900/10 sm:rounded-[1.35rem]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1 -left-1 z-20 h-8 w-8 border-t-2 border-l-2 border-brand-emerald sm:h-10 sm:w-10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1 -bottom-1 z-20 h-8 w-8 border-r-2 border-b-2 border-brand-blue sm:h-10 sm:w-10"
      />

      <div className="hero-collage-grid relative z-10 h-full min-h-[15rem] w-full overflow-hidden rounded-[1rem] bg-navy-950/5 p-1.5 sm:min-h-[17rem] sm:rounded-[1.2rem] sm:p-2 lg:min-h-0">
        {HERO_COLLAGE.map((tile, index) => (
          <motion.div
            key={tile.src}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12 + index * 0.035,
              ease: EASE,
            }}
            className={`${tile.className} group/tile relative overflow-hidden rounded-[0.55rem] shadow-[0_12px_32px_-16px_rgb(8_28_52_/_0.55)] ring-1 ring-white/40 sm:rounded-[0.75rem]`}
          >
            {tile.video ? (
              <>
                <video
                  className={`hero-live-video absolute inset-0 h-full w-full object-cover ${tile.videoFit ?? "object-center"}`}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                  poster={tile.src}
                  aria-label={tile.label}
                >
                  <source src={tile.video} type="video/mp4" />
                </video>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(8,28,52,0.18)_100%)]"
                />
              </>
            ) : (
              <Image
                src={tile.src}
                alt={tile.label}
                fill
                priority={index < 3}
                sizes={tile.sizes}
                className="object-cover object-center transition-transform duration-700 ease-out group-hover/tile:scale-105"
              />
            )}
            <div
              className={`absolute inset-0 bg-gradient-to-t to-transparent ${
                tile.video
                  ? "from-navy-950/55 via-navy-950/8 opacity-90"
                  : "from-navy-950/80 via-navy-950/15 opacity-95"
              }`}
            />
            <span
              className={`absolute bottom-2 left-2 z-10 font-display tracking-wide text-white drop-shadow-md sm:bottom-2.5 sm:left-2.5 ${
                tile.featured
                  ? "text-[0.75rem] font-bold sm:text-xs"
                  : "text-[0.58rem] font-semibold uppercase sm:text-[0.65rem]"
              }`}
            >
              {tile.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="home-hero relative isolate overflow-hidden bg-white pt-[max(5.25rem,env(safe-area-inset-top))] pb-14 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20 lg:min-h-[100svh] lg:min-h-[100dvh] lg:pb-16">
      {/* Soft white stage — seamless field, no left/right divide */}
      <div aria-hidden className="home-hero-wash pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgba(10,77,206,0.06),transparent_46%),radial-gradient(ellipse_at_88%_22%,rgba(0,200,117,0.05),transparent_44%)]" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(8,28,52,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(8,28,52,0.03)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_72%)]" />
      </div>

      {/* Copy + gallery on one continuous canvas */}
      <div className="container-page relative z-10 grid w-full items-center gap-10 sm:gap-12 lg:min-h-[calc(100svh-6.5rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-12 2xl:gap-14">
        {/* LEFT — free typography on white (no frosted card) */}
        <div className="hero-copy-fit relative flex min-w-0 flex-col justify-center lg:py-4">
          <div className="hero-copy-stack flex min-w-0 flex-col">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                className="hero-copy-kicker font-editorial italic text-navy-500"
              >
                Precision cleaning. National delivery.
              </motion.p>
              <h1 className="hero-copy-title font-display font-bold tracking-[-0.035em] text-navy-950">
                <span className="split-line">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.12, ease: EASE }}
                    className="block"
                  >
                    Commercial cleaning
                  </motion.span>
                </span>
                <span className="split-line">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.22, ease: EASE }}
                    className="block"
                  >
                    that looks this{" "}
                    <span className="text-gradient-brand">sharp</span>
                  </motion.span>
                </span>
                <span className="split-line">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.32, ease: EASE }}
                    className="hero-copy-subhead block font-semibold tracking-[-0.03em] text-navy-700"
                  >
                    Across Australia & New Zealand
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
              className="hero-copy-body min-w-0 space-y-3.5 leading-relaxed font-medium text-navy-600"
            >
              <p>
                From office floors to healthcare, transport and industrial sites — one national standard, one account team, presentation-ready results.
              </p>
              <p>
                Trained, site-inducted crews — held to the same standard on every shift.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.58, ease: EASE }}
              className="hero-copy-actions mt-2 flex flex-wrap items-center lg:mt-3"
            >
              <Button href="/contact" variant="emerald" size="md" withArrow>
                Contact us
              </Button>
              <Button href="#services" variant="outline" size="md">
                Explore services
              </Button>
              <a
                href="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors hover:text-brand-blue"
              >
                Our story
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Light trust line — no boxed chip tray */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
            className="hero-copy-trust mt-10 hidden min-w-0 w-full border-t border-navy-900/8 pt-6 lg:block"
          >
            <p className="mb-3 text-[0.65rem] font-bold tracking-[0.18em] text-navy-400 uppercase">
              Trusted standards
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {heroBadges.map((badge, index) => (
                <motion.li
                  key={badge.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.72 + index * 0.05,
                    ease: EASE,
                  }}
                  className="inline-flex min-w-0 items-center gap-2 text-[0.8rem] font-semibold text-navy-800"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-50 text-brand-emerald">
                    <badge.icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  {badge.label}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Mobile / tablet stats */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
            className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:hidden"
          >
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-navy-900/8 bg-white px-3.5 py-3.5 shadow-soft"
              >
                <div className="font-display text-2xl leading-none font-bold text-navy-950 sm:text-3xl">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    isLiteral={"isLiteral" in stat ? stat.isLiteral : false}
                  />
                </div>
                <div className="mt-1.5 text-[0.7rem] font-semibold text-navy-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — photo gallery + stats */}
        <div className="relative flex min-h-0 flex-col gap-4 lg:h-[min(38rem,calc(100svh-7.25rem))] xl:h-[min(42rem,calc(100svh-6.75rem))] 2xl:h-[min(44rem,calc(100svh-6.5rem))]">
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="flex shrink-0 items-end justify-between gap-3 px-0.5"
          >
            <div>
              <p className="text-[0.65rem] font-bold tracking-[0.22em] text-brand-blue uppercase">
                Cleaning gallery
              </p>
              <p className="mt-0.5 text-sm font-semibold text-navy-800">
                Every discipline. Clearly visible.
              </p>
            </div>
          </motion.div>

          <HeroCollage className="min-h-0 flex-1" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: EASE }}
            className="relative hidden shrink-0 overflow-hidden rounded-[1.35rem] border border-navy-900/10 bg-navy-950 p-1 shadow-lift lg:block"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(0,200,117,0.22),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgba(57,182,255,0.18),transparent_45%)]" />
            <div className="relative grid grid-cols-4 gap-px overflow-hidden rounded-[1.15rem] bg-white/10">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.62 + index * 0.07,
                    ease: EASE,
                  }}
                  className="bg-navy-950/80 px-3 py-3.5 backdrop-blur-sm xl:px-4 xl:py-4"
                >
                  <div className="font-display text-2xl leading-none font-bold text-white xl:text-3xl">
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      isLiteral={"isLiteral" in stat ? stat.isLiteral : false}
                    />
                  </div>
                  <div className="mt-2 text-[0.65rem] leading-snug font-medium text-white/65 xl:text-[0.7rem]">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#markets"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="pointer-only absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-navy-400 transition-colors hover:text-navy-700 min-[900px]:flex [@media(max-height:780px)]:hidden"
        aria-label="Scroll to content"
      >
        <span className="text-[0.625rem] font-bold tracking-[0.22em] uppercase">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}

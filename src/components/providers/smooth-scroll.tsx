"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import "lenis/dist/lenis.css";

function jumpToFront() {
  // Keep intentional deep links (#services, #contact, …).
  if (window.location.hash) return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" in window ? "instant" : "auto" } as ScrollToOptions);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/**
 * Lightweight Lenis smooth scroll — snappy wheel response without GSAP
 * ticker / ScrollTrigger coupling (no pinned ScrollTriggers on this site).
 *
 * Nested areas opt out surgically:
 * - Services index rail: `data-lenis-prevent` so wheel scrolls the list
 *   instead of the page.
 * - Testimonials mobile chips: horizontal-only (`overflow-y: hidden`) so they
 *   do NOT use `data-lenis-prevent` — vertical wheel must keep driving Lenis.
 *
 * Also disables browser scroll restoration so a reload always opens at
 * the front of the page (hero), not the last scrolled section.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    jumpToFront();

    const onPageShow = (event: PageTransitionEvent) => {
      // Back-forward cache can restore the old scroll offset.
      if (event.persisted) jumpToFront();
    };
    window.addEventListener("pageshow", onPageShow);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      return () => window.removeEventListener("pageshow", onPageShow);
    }

    const lenis = new Lenis({
      // Short duration keeps scroll feeling native/snappy rather than floaty.
      duration: 0.65,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.25,
      anchors: true,
      stopInertiaOnNavigate: true,
    });

    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

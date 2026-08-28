"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { LoadingScreen } from "@/components/brand/loading-screen";
import { cn } from "@/lib/utils";

const MIN_MS = 1100;
const MAX_MS = 1600;
const EXIT_MS = 480;

type Phase = "show" | "exit" | "gone";

/**
 * Branded intro splash on every full page load. Duration is short
 * (fonts-ready capped ~1.1–1.6s) with click-to-skip and reduced-motion
 * fast-path. Client route navigations use `loading.tsx` instead.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>("show");
  const settled = useRef(false);
  const previousOverflow = useRef<string | null>(null);

  useEffect(() => {
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduce ? 120 : MIN_MS;
    const max = reduce ? 280 : MAX_MS;
    let holdTimer = 0;
    let exitTimer = 0;

    const dismiss = () => {
      if (settled.current) return;
      settled.current = true;
      setPhase("exit");
      exitTimer = window.setTimeout(() => {
        setPhase("gone");
        if (previousOverflow.current !== null) {
          document.body.style.overflow = previousOverflow.current;
          previousOverflow.current = null;
        }
      }, reduce ? 80 : EXIT_MS);
    };

    const ready = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, max);
      }),
    ]);

    ready.then(() => {
      holdTimer = window.setTimeout(dismiss, min);
    });

    return () => {
      settled.current = true;
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      if (previousOverflow.current !== null) {
        document.body.style.overflow = previousOverflow.current;
        previousOverflow.current = null;
      }
    };
  }, []);

  const skipIntro = () => {
    if (settled.current) return;
    settled.current = true;
    setPhase("exit");
    window.setTimeout(() => {
      setPhase("gone");
      if (previousOverflow.current !== null) {
        document.body.style.overflow = previousOverflow.current;
        previousOverflow.current = null;
      } else {
        document.body.style.overflow = "";
      }
    }, EXIT_MS);
  };

  const onSkipKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    skipIntro();
  };

  if (phase === "gone") return null;

  return (
    <div
      className={cn(
        "intro-splash fixed inset-0 z-[210] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        phase === "exit" && "pointer-events-none opacity-0",
      )}
    >
      {/*
        Use role="button" div instead of <button suppressHydrationWarning> so password-manager /
        form-detector extensions do not inject fdprocessedid before hydrate.
      */}
      <div
        role="button"
        tabIndex={0}
        className="absolute inset-0 z-10 cursor-default border-0 bg-transparent p-0"
        aria-label="Skip intro"
        suppressHydrationWarning
        onClick={skipIntro}
        onKeyDown={onSkipKeyDown}
      />
      <LoadingScreen variant="fill" className="h-full min-h-0" />
    </div>
  );
}

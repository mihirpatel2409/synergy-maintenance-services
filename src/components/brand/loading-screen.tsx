import Image from "next/image";

import { cn } from "@/lib/utils";

type LoadingScreenProps = {
  className?: string;
  /** `overlay` pins above the app; `fill` sizes to its parent. */
  variant?: "overlay" | "fill";
};

/**
 * Branded Synergy loading composition — official lockup on a soft canvas
 * with sparkle pulse and progress shimmer. CSS-driven for `loading.tsx`.
 */
export function LoadingScreen({
  className,
  variant = "overlay",
}: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading Synergy Maintenance Services"
      className={cn(
        "synergy-loader relative isolate flex items-center justify-center overflow-hidden bg-[#f0f0f0]",
        variant === "overlay" && "fixed inset-0 z-[200]",
        variant === "fill" && "min-h-[100svh] w-full",
        className,
      )}
    >
      {/* Soft paper atmosphere — matches brand artwork */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(165deg,#f4f4f4_0%,#ebebeb_45%,#f7f7f7_100%)]" />
        <div className="synergy-loader-orb absolute -top-[12%] -left-[10%] h-[22rem] w-[22rem] rounded-full bg-brand-blue/[0.08] blur-[90px] sm:h-[30rem] sm:w-[30rem]" />
        <div className="synergy-loader-orb synergy-loader-orb-delay absolute top-[18%] -right-[8%] h-[18rem] w-[18rem] rounded-full bg-brand-emerald/[0.10] blur-[80px] sm:h-[26rem] sm:w-[26rem]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgb(8 28 52 / 0.04) 0.6px, transparent 0.6px)",
            backgroundSize: "16px 16px",
          }}
        />
      </div>

      <div className="relative z-10 flex w-full max-w-[min(92vw,22rem)] flex-col items-center px-6 text-center">
        <div className="synergy-loader-mark relative">
          <span
            aria-hidden
            className="synergy-loader-ring absolute top-1/2 left-1/2 h-[min(78vw,19rem)] w-[min(78vw,19rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy-900/8"
          />
          <Image
            src="/brand/logo-lockup.png"
            alt="Synergy Maintenance Services"
            width={384}
            height={409}
            className="relative h-auto w-[min(16rem,72vw)] object-contain drop-shadow-[0_18px_40px_rgb(8_28_52/0.12)] sm:w-[18rem]"
            priority
          />
        </div>

        <div
          className="synergy-loader-track relative mt-8 h-[2px] w-full max-w-[10rem] overflow-hidden rounded-full bg-navy-900/10 sm:mt-10 sm:max-w-[12rem]"
          aria-hidden
        >
          <span className="synergy-loader-bar absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-brand-blue via-brand-accent to-brand-emerald" />
        </div>
      </div>

      <span className="sr-only">Loading…</span>
    </div>
  );
}

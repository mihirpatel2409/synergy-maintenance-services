"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

import { clamp, cn } from "@/lib/utils";

type BeforeAfterProps = {
  before: string;
  after: string;
  title: string;
  location: string;
  note?: string;
  /** Shorter frame + tighter caption for dense sections. */
  compact?: boolean;
};

export function BeforeAfter({
  before,
  after,
  title,
  location,
  note,
  compact = false,
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!dragging.current) return;
      event.preventDefault();
      updateFromClientX(event.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [updateFromClientX]);

  return (
    <figure
      className={cn(
        "group overflow-hidden border border-navy-900/8 bg-white shadow-soft",
        compact ? "rounded-[1.15rem]" : "rounded-card-lg shadow-card",
      )}
    >
      <div
        ref={containerRef}
        className={cn(
          "relative cursor-ew-resize touch-none select-none",
          compact ? "aspect-[16/8] sm:aspect-[21/9]" : "aspect-[16/10]",
        )}
        onPointerDown={(event) => {
          dragging.current = true;
          updateFromClientX(event.clientX);
        }}
      >
        {/* After sits underneath and is revealed as the handle moves left. */}
        <Image
          src={after}
          alt={`${title} after restoration`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`${title} before restoration`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <span
          className={cn(
            "absolute left-3 rounded-pill bg-navy-950/70 font-semibold tracking-wide text-white uppercase backdrop-blur-sm sm:left-4",
            compact
              ? "top-2.5 px-2.5 py-1 text-[0.625rem]"
              : "top-4 px-3 py-1.5 text-[0.6875rem]",
          )}
        >
          Before
        </span>
        <span
          className={cn(
            "absolute right-3 rounded-pill bg-brand-emerald font-semibold tracking-wide text-navy-950 uppercase sm:right-4",
            compact
              ? "top-2.5 px-2.5 py-1 text-[0.625rem]"
              : "top-4 px-3 py-1.5 text-[0.6875rem]",
          )}
        >
          After
        </span>

        {/* Handle */}
        <div
          className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <button suppressHydrationWarning
            type="button"
            role="slider"
            aria-label={`Reveal ${title} before and after`}
            aria-valuenow={Math.round(position)}
            aria-valuemin={0}
            aria-valuemax={100}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") setPosition((p) => clamp(p - 4, 0, 100));
              if (event.key === "ArrowRight") setPosition((p) => clamp(p + 4, 0, 100));
            }}
            className={cn(
              "absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy-900 shadow-lift transition-transform duration-300 group-hover:scale-110",
              compact ? "h-9 w-9" : "h-11 w-11",
            )}
          >
            <MoveHorizontal
              className={compact ? "h-3.5 w-3.5" : "h-4 w-4"}
              strokeWidth={2.4}
            />
          </button>
        </div>
      </div>

      <figcaption className={compact ? "px-4 py-3.5 sm:px-5" : "p-7"}>
        <h3
          className={cn(
            "font-display font-bold text-navy-900",
            compact ? "text-base" : "text-lg",
          )}
        >
          {title}
        </h3>
        <p className={cn("text-navy-400", compact ? "mt-0.5 text-xs" : "mt-1 text-sm")}>
          {location}
        </p>
        {note && !compact && (
          <p className="mt-3 text-sm leading-relaxed text-navy-500">{note}</p>
        )}
      </figcaption>
    </figure>
  );
}

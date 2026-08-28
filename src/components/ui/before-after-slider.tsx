"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { clamp, cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  initialPosition?: number;
  beforeLabel?: string;
  afterLabel?: string;
  beforeCaption?: string;
  afterCaption?: string;
  className?: string;
};

const DEMO_KEYS = [
  { at: 0, value: 50 },
  { at: 420, value: 50 },
  { at: 1680, value: 30 },
  { at: 2140, value: 30 },
  { at: 3680, value: 70 },
  { at: 4140, value: 70 },
  { at: 5480, value: 50 },
] as const;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function interpolateDemo(elapsed: number) {
  const last = DEMO_KEYS[DEMO_KEYS.length - 1];
  if (elapsed <= DEMO_KEYS[0].at) return DEMO_KEYS[0].value;
  if (elapsed >= last.at) return last.value;

  for (let i = 0; i < DEMO_KEYS.length - 1; i += 1) {
    const a = DEMO_KEYS[i];
    const b = DEMO_KEYS[i + 1];
    if (elapsed >= a.at && elapsed <= b.at) {
      const p = b.at === a.at ? 1 : (elapsed - a.at) / (b.at - a.at);
      return a.value + (b.value - a.value) * easeInOutCubic(p);
    }
  }

  return last.value;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  initialPosition = 50,
  beforeLabel = "Before",
  afterLabel = "After",
  beforeCaption,
  afterCaption,
  className,
}: BeforeAfterSliderProps) {
  const labelId = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(clamp(initialPosition, 0, 100));
  const draggingRef = useRef(false);
  const interactedRef = useRef(false);
  const pendingXRef = useRef<number | null>(null);
  const dragRafRef = useRef(0);
  const demoRafRef = useRef(0);

  const [position, setPosition] = useState(() => clamp(initialPosition, 0, 100));

  const commitPosition = useCallback((next: number) => {
    const value = clamp(next, 0, 100);
    positionRef.current = value;
    setPosition(value);
  }, []);

  const positionFromClientX = useCallback((clientX: number) => {
    const node = frameRef.current;
    if (!node) return positionRef.current;
    const rect = node.getBoundingClientRect();
    if (rect.width <= 0) return positionRef.current;
    return clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
  }, []);

  const scheduleFromClientX = useCallback(
    (clientX: number) => {
      pendingXRef.current = clientX;
      if (dragRafRef.current) return;
      dragRafRef.current = requestAnimationFrame(() => {
        dragRafRef.current = 0;
        const x = pendingXRef.current;
        if (x == null) return;
        pendingXRef.current = null;
        commitPosition(positionFromClientX(x));
      });
    },
    [commitPosition, positionFromClientX],
  );

  const stopDemoForever = useCallback(() => {
    interactedRef.current = true;
    if (demoRafRef.current) {
      cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = 0;
    }
  }, []);

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      event.preventDefault();
      stopDemoForever();
      draggingRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      commitPosition(positionFromClientX(event.clientX));
    },
    [commitPosition, positionFromClientX, stopDemoForever],
  );

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      event.preventDefault();
      scheduleFromClientX(event.clientX);
    },
    [scheduleFromClientX],
  );

  const endDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  const onRangeChange = useCallback(
    (value: number) => {
      stopDemoForever();
      commitPosition(value);
    },
    [commitPosition, stopDemoForever],
  );

  useEffect(() => {
    return () => {
      if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current);
      if (demoRafRef.current) cancelAnimationFrame(demoRafRef.current);
    };
  }, []);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const narrow = window.matchMedia("(max-width: 768px)");
    if (reduce.matches || coarse.matches || narrow.matches) return;

    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started || interactedRef.current) return;
        started = true;
        io.disconnect();

        const origin = performance.now();
        const duration = DEMO_KEYS[DEMO_KEYS.length - 1].at;

        const tick = (now: number) => {
          if (interactedRef.current || draggingRef.current) {
            demoRafRef.current = 0;
            return;
          }
          const elapsed = now - origin;
          commitPosition(interpolateDemo(elapsed));
          if (elapsed < duration) {
            demoRafRef.current = requestAnimationFrame(tick);
          } else {
            demoRafRef.current = 0;
          }
        };

        demoRafRef.current = requestAnimationFrame(tick);
      },
      { threshold: 0.42 },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [commitPosition]);

  const rounded = Math.round(position);
  const afterClip = `${100 - position}%`;

  return (
    <figure
      className={cn(
        "ba-slider group relative overflow-hidden border border-navy-900/8 bg-navy-950 shadow-card",
        className,
      )}
    >
      <div
        ref={frameRef}
        className="ba-slider-stage relative w-full cursor-ew-resize touch-none select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 72rem"
          className="pointer-events-none object-cover object-center"
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${afterClip} 0 0)` }}
        >
          <Image
            src={afterImage}
            alt={afterAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 72rem"
            className="object-cover object-center"
          />
        </div>

        <div className="pointer-events-none absolute top-3 left-3 z-10 flex max-w-[46%] flex-col items-start gap-1.5 sm:top-4 sm:left-4">
          <span className="rounded-pill bg-navy-950/70 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm sm:px-3 sm:py-1.5">
            {beforeLabel}
          </span>
          {beforeCaption ? (
            <span className="rounded-pill bg-navy-950/50 px-2 py-0.5 text-[0.625rem] leading-snug text-white/80 backdrop-blur-sm sm:px-2.5">
              {beforeCaption}
            </span>
          ) : null}
        </div>

        <div className="pointer-events-none absolute top-3 right-3 z-10 flex max-w-[46%] flex-col items-end gap-1.5 sm:top-4 sm:right-4">
          <span className="rounded-pill bg-brand-emerald px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.16em] text-navy-950 uppercase sm:px-3 sm:py-1.5">
            {afterLabel}
          </span>
          {afterCaption ? (
            <span className="rounded-pill bg-navy-950/50 px-2 py-0.5 text-[0.625rem] leading-snug text-white/80 backdrop-blur-sm sm:px-2.5">
              {afterCaption}
            </span>
          ) : null}
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-px -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(8_28_52/0.18),0_0_18px_rgb(0_0_0/0.35)]"
          style={{ left: `${position}%` }}
        >
          <span
            aria-hidden
            className="ba-slider-handle absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white text-navy-900 shadow-[0_4px_18px_rgb(8_28_52/0.28)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-active:scale-[0.96]"
          >
            <span className="flex items-center text-navy-800">
              <ChevronLeft className="-mr-0.5 h-3.5 w-3.5" strokeWidth={2.6} />
              <ChevronRight className="-ml-0.5 h-3.5 w-3.5" strokeWidth={2.6} />
            </span>
          </span>
        </div>

        <label htmlFor={labelId} className="sr-only">
          Compare before and after cleaning
        </label>
        <input
          id={labelId}
          type="range"
          min={0}
          max={100}
          step={1}
          value={rounded}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rounded}
          aria-valuetext={`${rounded} percent professionally cleaned`}
          aria-label="Reveal before and after cleaning"
          onChange={(event) => onRangeChange(Number(event.target.value))}
          className="ba-slider-range"
        />
      </div>
    </figure>
  );
}

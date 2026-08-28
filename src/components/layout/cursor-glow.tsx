"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Soft pointer trail. RAF only runs while catching up to the cursor,
 * then idles — avoids a permanent 60fps paint tax on scroll.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canHover.matches || reduced.matches) return;

    setEnabled(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const glow = { ...target };
    const ring = { ...target };
    let frame = 0;
    let running = false;

    const apply = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x - 140}px, ${glow.y - 140}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 10}px, ${ring.y - 10}px, 0)`;
      }
    };

    const tick = () => {
      glow.x += (target.x - glow.x) * 0.18;
      glow.y += (target.y - glow.y) * 0.18;
      ring.x += (target.x - ring.x) * 0.32;
      ring.y += (target.y - ring.y) * 0.32;
      apply();

      const settled =
        Math.abs(target.x - glow.x) < 0.35 &&
        Math.abs(target.y - glow.y) < 0.35 &&
        Math.abs(target.x - ring.x) < 0.35 &&
        Math.abs(target.y - ring.y) < 0.35;

      if (settled) {
        running = false;
        frame = 0;
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-[280px] w-[280px] rounded-full opacity-35 blur-[48px]"
        style={{
          background:
            "radial-gradient(circle, rgba(57,182,255,0.16) 0%, rgba(0,200,117,0.06) 50%, transparent 72%)",
        }}
      />
      <div
        ref={ringRef}
        className="absolute top-0 left-0 h-5 w-5 rounded-full border border-brand-accent/35"
      />
    </div>
  );
}

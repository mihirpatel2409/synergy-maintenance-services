"use client";

import { useRef } from "react";

import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Maximum rotation in degrees on each axis. */
  intensity?: number;
  /** Adds a spotlight that tracks the pointer across the card face. */
  spotlight?: boolean;
};

/**
 * 3D tilt plus pointer spotlight. Both effects are driven by CSS custom
 * properties written directly to the node, so hovering a card never triggers a
 * React render — important when a grid holds twenty of them.
 */
export function TiltCard({
  children,
  className,
  intensity = 6,
  spotlight = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    cancelAnimationFrame(frame.current);
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    frame.current = requestAnimationFrame(() => {
      node.style.setProperty("--tilt-x", `${(0.5 - py) * intensity * 2}deg`);
      node.style.setProperty("--tilt-y", `${(px - 0.5) * intensity * 2}deg`);
      node.style.setProperty("--spot-x", `${px * 100}%`);
      node.style.setProperty("--spot-y", `${py * 100}%`);
    });
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    cancelAnimationFrame(frame.current);
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "group relative touch-pan-y [transform-style:preserve-3d]",
        "[transform:perspective(1100px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]",
        "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        className,
      )}
    >
      {spotlight && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--spot-x,50%) var(--spot-y,50%), rgba(57,182,255,0.14), transparent 60%)",
          }}
        />
      )}
      {children}
    </div>
  );
}

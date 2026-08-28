"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "emerald" | "ghost" | "outline" | "light";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand-blue text-white shadow-glow-blue hover:shadow-[0_24px_60px_-16px_rgba(10,77,206,0.7)]",
  emerald:
    "bg-brand-emerald text-navy-950 shadow-glow-emerald hover:shadow-[0_24px_60px_-16px_rgba(0,200,117,0.65)]",
  outline:
    "border border-navy-900/15 bg-transparent text-navy-900 hover:border-navy-900/30",
  ghost: "bg-white/8 text-white backdrop-blur-md hover:bg-white/14",
  light: "bg-white text-navy-900 shadow-card hover:shadow-lift",
};

const SIZES: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-7 text-[0.9375rem]",
  lg: "h-[3.5rem] px-9 text-base",
};

type Ripple = { id: number; x: number; y: number };

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Renders a trailing arrow that slides on hover. */
  withArrow?: boolean;
  /** Pulls the button toward the pointer within a small radius. */
  magnetic?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  withArrow = false,
  magnetic = true,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleMove = (event: React.PointerEvent) => {
    if (!magnetic || !ref.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    // Capped at ~7px so the control never detaches from its layout slot.
    ref.current.style.transform = `translate3d(${dx * 0.18}px, ${dy * 0.28}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  const handleDown = (event: React.PointerEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
    ]);
    window.setTimeout(
      () => setRipples((prev) => prev.filter((r) => r.id !== id)),
      620,
    );
  };

  const content = (
    <>
      {/* Gradient sheen that sweeps across on hover. */}
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
      />

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden
          className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45"
          style={{
            left: ripple.x,
            top: ripple.y,
            animation: "pulse-ring 0.62s cubic-bezier(0.16,1,0.3,1) forwards",
            transform: "translate(-50%,-50%) scale(1)",
          }}
        />
      ))}

      <span className="relative z-10 flex items-center gap-2 font-semibold tracking-[-0.01em] whitespace-nowrap">
        {children}
        {withArrow && (
          <ArrowRight
            className="h-[1.05em] w-[1.05em] transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
            strokeWidth={2.4}
          />
        )}
      </span>
    </>
  );

  const classes = cn(
    "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-pill",
    "transition-[box-shadow,background-color,border-color,transform] duration-300 ease-out",
    "will-change-transform disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    const Tag = external ? "a" : Link;

    return (
      <Tag
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        href={href}
        className={classes}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onPointerDown={handleDown}
        {...(external ? { rel: "noopener noreferrer" } : {})}
      >
        {content}
      </Tag>
    );
  }

  return (
    <button
      suppressHydrationWarning
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleDown}
    >
      {content}
    </button>
  );
}

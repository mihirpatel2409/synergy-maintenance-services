"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "scale";

/**
 * One IntersectionObserver is shared by every Reveal on the page. Creating an
 * observer per element is the usual approach and it does not scale — this page
 * declares well over a hundred reveals.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === "undefined") return observer;

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.revealDelay ?? 0);
        window.setTimeout(() => el.classList.add("is-revealed"), delay);
        observer?.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
  );

  return observer;
}

type RevealProps = {
  children: React.ReactNode;
  direction?: Direction;
  /** Milliseconds, for staggering siblings. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span";
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-revealed");
      return;
    }

    const io = getObserver();
    io?.observe(node);
    return () => io?.unobserve(node);
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-reveal={direction}
      data-reveal-delay={delay || undefined}
      className={cn(className)}
    >
      {children}
    </Tag>
  );
}

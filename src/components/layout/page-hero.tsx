import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  crumbs?: Crumb[];
  /** Artwork key from `public/art` (used when `image` is not set). */
  art?: string;
  /** Optional editorial photograph (Unsplash / local). */
  image?: string;
  imageAlt?: string;
  /** Use Instrument Serif for lavish industry titles. */
  editorial?: boolean;
  /** Deep sapphire luxury atmosphere (About and similar). */
  luxury?: boolean;
  /** Optional brand mark above the eyebrow. */
  brand?: string;
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
  art = "commercial",
  image,
  imageAlt = "",
  editorial = false,
  luxury = false,
  brand,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-[max(7.5rem,calc(env(safe-area-inset-top)+5.5rem))] pb-14 text-white sm:pt-40 sm:pb-20 md:pt-48 md:pb-28">
      <Image
        src={image ?? `/art/${art}.svg`}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={cn(
          "-z-20 object-cover",
          image ? (luxury ? "opacity-55 scale-[1.02]" : "opacity-70") : "opacity-60",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          luxury
            ? "bg-[linear-gradient(112deg,rgb(2_12_28/0.97)_0%,rgb(4_22_52/0.9)_42%,rgb(6_32_78/0.68)_72%,rgb(4_16_40/0.88)_100%)]"
            : "bg-[linear-gradient(100deg,rgba(4,16,31,0.96)_0%,rgba(4,16,31,0.8)_48%,rgba(4,16,31,0.55)_100%)]",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute -z-10 rounded-full blur-[140px]",
          luxury
            ? "animate-sapphire-drift -top-40 right-0 h-[38rem] w-[38rem] bg-[radial-gradient(circle,rgb(57_182_255/0.28),transparent_70%)]"
            : "animate-aurora -top-40 left-1/4 h-[34rem] w-[34rem] bg-brand-blue/22",
        )}
      />
      {luxury && (
        <>
          <div
            aria-hidden
            className="animate-sapphire-drift absolute -bottom-32 -left-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-blue/25 blur-[120px] [animation-delay:-9s]"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand-accent/45 to-transparent"
          />
          <div
            aria-hidden
            className="grid-lines-dark absolute inset-0 -z-10 opacity-[0.18]"
          />
        </>
      )}

      <div className="container-page relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/45">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-white/25" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {brand && (
          <p
            className={cn(
              "font-display font-bold tracking-[-0.04em] text-white",
              luxury
                ? "text-[clamp(2.5rem,1.3rem+4vw,4.75rem)] leading-[0.92]"
                : "text-display-md",
            )}
          >
            {brand}
          </p>
        )}

        {eyebrow && (
          <Eyebrow
            tone={luxury ? "sapphire" : "dark"}
            className={cn(brand && "mt-5")}
          >
            {eyebrow}
          </Eyebrow>
        )}

        <h1
          className={cn(
            "mt-5 max-w-4xl text-white",
            editorial
              ? "font-editorial text-[clamp(2.75rem,1.5rem+5vw,5.5rem)] leading-[0.95] tracking-[-0.02em]"
              : "text-display-lg",
          )}
        >
          {title}
        </h1>

        {description && (
          <p className="mt-6 max-w-2xl text-lead text-white/60">{description}</p>
        )}

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

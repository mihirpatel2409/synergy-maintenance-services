import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { aboutPhotos } from "@/lib/content/company";

/**
 * Dedicated /about hero — full-bleed sapphire plane, brand-first composition.
 * One job: Synergy as the dominant signal, then a single promise and CTAs.
 */
export function AboutHero() {
  return (
    <section className="about-hero relative isolate flex min-h-[min(100svh,56rem)] flex-col justify-end overflow-hidden bg-[var(--about-ink)] pt-[max(7.5rem,calc(env(safe-area-inset-top)+5.5rem))] pb-14 text-white sm:pb-20 md:min-h-[min(100svh,62rem)] md:pb-24">
      <Image
        src={aboutPhotos.city.src}
        alt={aboutPhotos.city.alt}
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-[58%_28%] sm:object-[center_22%]"
      />
      <div aria-hidden className="about-hero-wash absolute inset-0 -z-20" />
      <div aria-hidden className="about-hero-veil absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-8%] -z-10 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgb(57_182_255/0.28),transparent_68%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgb(10_77_206/0.35),transparent_70%)]"
      />
      <div
        aria-hidden
        className="grid-lines-dark absolute inset-0 -z-10 opacity-[0.12]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent"
      />
      <div aria-hidden className="about-mask-fade-bottom absolute inset-x-0 bottom-0 z-10 h-24" />

      <div className="container-page relative z-20">
        <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/45">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-white/25" />
              <span className="text-white/80">About</span>
            </li>
          </ol>
        </nav>

        <Reveal>
          <p className="font-display text-[clamp(3.25rem,1.6rem+7vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.045em] text-white">
            Synergy
          </p>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-5 inline-flex items-center gap-2.5 text-eyebrow text-brand-accent uppercase">
            <span aria-hidden className="h-px w-8 bg-brand-accent/50" />
            Maintenance Services
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-6 max-w-[18ch] font-editorial text-[clamp(1.85rem,1.15rem+2.4vw,3.35rem)] leading-[1.08] tracking-[-0.02em] text-white/92">
            Commercial standards that hold across{" "}
            <span className="text-gradient-sapphire">Australia &amp; New Zealand</span>
          </h1>
        </Reveal>

        <Reveal delay={170}>
          <p className="mt-5 max-w-xl text-lead text-white/55">
            Headquartered in Adelaide, with an Auckland hub for New Zealand.
            Directly employed crews, national delivery, and evidence that holds
            on audit day.
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/contact" variant="primary" withArrow magnetic>
            Contact Adelaide HQ
          </Button>
          <Button href="/careers" variant="ghost" withArrow>
            Careers
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

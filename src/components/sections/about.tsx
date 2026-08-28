import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { aboutPhotos } from "@/lib/content/company";

/**
 * Homepage About — sapphire/navy luxury editorial.
 * Brand-first Synergy signal, dual-frame cleaning collage, woven proof.
 * Fluid viewport system (clamp + height-aware tokens; no sticky/100vh lock).
 */
export function About() {
  return (
    <section
      id="about"
      className="about-home relative isolate overflow-hidden bg-navy-950 text-white"
    >
      {/* Atmosphere — janitorial cart still + sapphire washes (not another mop plate) */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={aboutPhotos.mop.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_28%] opacity-[0.42] scale-[1.01]"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(118deg,rgb(1_10_24/0.98)_0%,rgb(3_18_42/0.94)_34%,rgb(5_26_68/0.78)_62%,rgb(2_14_36/0.94)_100%)]"
        />
        <div
          aria-hidden
          className="about-home-orb absolute -top-28 right-[-8%] h-[min(34rem,68vw)] w-[min(34rem,68vw)] rounded-full bg-[radial-gradient(circle,rgb(57_182_255/0.2),transparent_68%)]"
        />
        <div
          aria-hidden
          className="absolute bottom-[-18%] left-[-14%] h-[min(28rem,58vw)] w-[min(28rem,58vw)] rounded-full bg-[radial-gradient(circle,rgb(10_77_206/0.26),transparent_72%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_12%,rgb(57_182_255/0.14),transparent_42%),radial-gradient(ellipse_at_12%_88%,rgb(8_50_133/0.32),transparent_48%)]"
        />
        <div
          aria-hidden
          className="about-home-grid-mask pointer-events-none absolute inset-0 opacity-[0.14]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/55 to-transparent"
        />
      </div>

      <div className="container-page about-home-shell relative">
        <div className="about-home-stage">
          <div className="about-home-copy">
            <Reveal>
              <div className="about-home-brand-block">
                <div className="about-home-brand-row">
                  <span aria-hidden className="about-home-rule" />
                  <p className="about-home-brand font-display font-bold text-white">
                    <span className="about-home-brand-text">Synergy</span>
                  </p>
                </div>
                <p className="about-home-locale">
                  Adelaide HQ · Auckland · Mainland capitals
                </p>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <p className="about-home-kicker">About Synergy</p>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="about-home-headline font-editorial text-white/95">
                Facility standards that{" "}
                <span className="text-gradient-sapphire">hold every shift</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="about-home-lead text-lead text-white/60">
                Synergy Maintenance Services delivers commercial cleaning and
                facility maintenance across Australia and New Zealand —
                headquartered in Adelaide, with an Auckland hub for NZ
                portfolios. Directly employed crews, documented systems, and
                evidence you can hand to an auditor.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <p className="about-home-lead about-home-lead-secondary text-sm leading-relaxed text-white/42 sm:text-[0.9375rem]">
                Hospitals, rail networks, government precincts and national
                office portfolios — sites where presentation is not a
                nice-to-have, and a bad night has real consequences.
              </p>
            </Reveal>

            <Reveal
              delay={240}
              className="about-home-actions flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Button href="/about" variant="primary" withArrow magnetic>
                Our story
              </Button>
              <Button href="/contact" variant="ghost" withArrow>
                Talk to Adelaide HQ
              </Button>
            </Reveal>
          </div>

          {/* Editorial dual-frame collage — glass hero + PPE / desk stack */}
          <div className="about-home-media">
            <Reveal direction="scale" delay={90}>
              <div className="about-home-collage">
                <figure className="about-home-plate group">
                  <Image
                    src={aboutPhotos.floor.src}
                    alt={aboutPhotos.floor.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 32vw"
                    className="object-cover object-[center_22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/88 via-navy-950/12 to-brand-blue/12"
                  />
                  <div
                    aria-hidden
                    className="about-home-plate-sheen pointer-events-none absolute inset-y-0 w-1/3"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-[clamp(0.9rem,0.65rem+0.9vw,1.5rem)]">
                    <p className="font-editorial text-[clamp(1.15rem,0.85rem+0.95vw,1.65rem)] leading-snug text-white">
                      Quiet excellence.
                      <br />
                      National delivery.
                    </p>
                    <p className="mt-2 text-[0.65rem] tracking-[0.16em] text-brand-accent/70 uppercase sm:text-xs">
                      Commercial programmes · AU &amp; NZ
                    </p>
                  </figcaption>
                </figure>

                <div className="about-home-stack">
                  <figure className="about-home-inset group">
                    <Image
                      src={aboutPhotos.team.src}
                      alt={aboutPhotos.team.alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 18vw"
                      className="object-cover object-[center_30%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-brand-blue/10"
                    />
                  </figure>
                  <figure className="about-home-inset group">
                    <Image
                      src={aboutPhotos.desk.src}
                      alt={aboutPhotos.desk.alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 18vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent"
                    />
                  </figure>
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={220} className="about-home-chip">
              <div className="about-home-chip-inner">
                <div className="about-home-chip-thumb relative overflow-hidden">
                  <Image
                    src={aboutPhotos.squeegee.src}
                    alt={aboutPhotos.squeegee.alt}
                    fill
                    sizes="96px"
                    className="object-cover object-[center_40%]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.65rem] font-medium tracking-[0.14em] text-brand-accent uppercase">
                    Directly employed
                  </p>
                  <p className="mt-1 text-xs leading-snug text-white/70 sm:text-sm">
                    100+ people · one accountable payroll
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

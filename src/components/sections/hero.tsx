import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn, withBasePath } from "@/lib/utils";

type Tile = {
  /** Grid slot a–i defined in globals.css. */
  area: string;
  label: string;
  /** Video tiles play muted and looped; the rest are stills. */
  video?: string;
  image: string;
  alt: string;
  /** Overrides the centre crop where the action sits off-centre. */
  objectPosition?: string;
};

/**
 * Nine slots, four of them moving. Only the larger tiles carry video so the
 * page is not decoding seven streams at once on a phone.
 */
const tiles: Tile[] = [
  {
    area: "a",
    label: "Commercial Cleaning",
    video: "/hero/commercial-cleaning.mp4",
    image: "/hero/commercial-cleaning-poster.jpg",
    alt: "Cleaner working through a commercial building after hours",
  },
  {
    area: "b",
    label: "Industrial Cleaning",
    video: "/hero/industrial-cleaning.mp4",
    image: "/hero/industrial-cleaning-poster.jpg",
    alt: "Industrial floor being cleaned inside a production facility",
  },
  {
    area: "c",
    label: "Office Cleaning",
    video: "/hero/office-cleaning.mp4",
    image: "/hero/office-cleaning-poster.jpg",
    alt: "Workstations and breakout areas cleaned in an office floor",
  },
  {
    area: "d",
    label: "Window Cleaning",
    // windows-cleaning.mp4 is rope access; this is the ground-level clean.
    video: "/hero/glass-cleaning.mp4",
    image: "/hero/glass-cleaning-poster.jpg",
    alt: "Operator squeegeeing a commercial window from ground level",
    // Portrait source: hold the squeegee and shoulders, not the waist.
    objectPosition: "50% 22%",
  },
  // e–g are single-cell squares, so their captions stay to one short word.
  {
    area: "e",
    label: "Carpet",
    image: "/hero/carpet-cleaning-poster.jpg",
    alt: "Commercial carpet cleaned by hot water extraction",
  },
  {
    area: "f",
    label: "Healthcare",
    image: "/hero/healthcare-cleaning-poster.jpg",
    alt: "Clinical area cleaned to infection-control standards",
  },
  {
    area: "g",
    label: "Pressure",
    image: "/hero/pressure-cleaning-poster.jpg",
    alt: "Hard exterior surface cleaned with a pressure washer",
  },
  {
    area: "h",
    label: "Retail",
    image: "/industries/retail.jpg",
    alt: "Cleaner mopping a supermarket aisle behind a wet floor sign",
  },
  {
    area: "i",
    label: "Depot, Rail & Transport",
    image: "/services/rail-and-transport.jpg",
    alt: "Transport depot and rolling stock cleaning",
  },
];

function CollageTile({ tile, index }: { tile: Tile; index: number }) {
  return (
    <figure
      className={cn(
        "group relative isolate m-0 overflow-hidden rounded-xl bg-navy-900",
        `hero-tile--${tile.area}`,
        tile.video && "hero-tile--video",
      )}
    >
      {tile.video ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={withBasePath(tile.image)}
          aria-label={tile.alt}
          style={{ objectPosition: tile.objectPosition }}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={withBasePath(tile.video)} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={tile.image}
          alt={tile.alt}
          fill
          priority={index < 2}
          sizes="(max-width: 1023px) 50vw, 25vw"
          style={{ objectPosition: tile.objectPosition }}
          className="hero-ken-burns object-cover"
        />
      )}

      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent"
      />

      <figcaption className="absolute inset-x-0 bottom-0 p-2.5 text-[0.6875rem] font-semibold tracking-[0.08em] text-white/90 uppercase sm:p-3 sm:text-xs">
        {tile.label}
      </figcaption>
    </figure>
  );
}

/**
 * The original marketing hero: brand copy split against a nine-tile bento of
 * the disciplines we actually run. Now opens /about.
 */
export function Hero() {
  return (
    <section className="home-hero relative isolate overflow-hidden bg-white pt-[max(8rem,calc(env(safe-area-inset-top)+6rem))] pb-16 sm:pb-20 lg:pt-36 lg:pb-24">
      <div
        aria-hidden
        className="grid-lines absolute inset-0 -z-10 opacity-[0.5]"
      />

      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
        <div className="hero-copy-fit flex min-w-0 flex-col">
          <div className="hero-copy-stack flex min-w-0 flex-col">
            <Reveal>
              <p className="hero-copy-kicker inline-flex items-center gap-2.5 text-eyebrow text-brand-blue uppercase">
                <span aria-hidden className="h-px w-8 bg-brand-blue/40" />
                About Synergy
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="hero-copy-title font-display font-bold tracking-[-0.03em] text-navy-900">
                One contract, one accountable cleaning partner
                <span className="hero-copy-subhead block font-editorial font-normal text-navy-500">
                  Across Australia &amp; New Zealand
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <div className="hero-copy-body text-navy-500">
                <p>
                  Synergy Maintenance Services runs commercial and industrial
                  cleaning programmes with directly employed, site-inducted
                  crews. Head office is in North Plympton, South Australia, with
                  an Auckland hub covering New Zealand.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={200}
              className="hero-copy-actions flex flex-wrap items-center"
            >
              <Button href="/contact" variant="primary" withArrow magnetic>
                Contact head office
              </Button>
              <Button href="/services" variant="outline" withArrow>
                Explore services
              </Button>
            </Reveal>
          </div>
        </div>

        {/* The grid is height:100%, so the slot is what actually sizes it. */}
        <Reveal
          delay={120}
          className="h-[27rem] min-w-0 sm:h-[32rem] lg:h-[32rem] xl:h-[36rem]"
        >
          <div className="hero-collage-grid">
            {tiles.map((tile, index) => (
              <CollageTile key={tile.area} tile={tile} index={index} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

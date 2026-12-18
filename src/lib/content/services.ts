import type { LucideIcon } from "lucide-react";
import {
  Brush,
  Building2,
  Camera,
  ClipboardCheck,
  Construction,
  DoorOpen,
  Droplets,
  Factory,
  Flame,
  GraduationCap,
  Landmark,
  Package,
  PanelsTopLeft,
  Blocks,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Train,
  Waves,
} from "lucide-react";

export type Service = {
  title: string;
  slug: string;
  /** One-line promise used on cards. */
  summary: string;
  icon: LucideIcon;
  /** Artwork key in `public/art/{art}.svg` (fallback only). */
  art: string;
  /** Editorial cleaning / facility photo — preferred on cards and heroes. */
  photo?: string;
  photoAlt?: string;
  /** Cards in the first tier render larger in the services grid. */
  featured?: boolean;
  /**
   * Keeps the service routable and listed in the full directory, but out of
   * the "What We Do" overview on the homepage.
   */
  excludeFromOverview?: boolean;
  /** Points shown on hover / on the detail page. */
  highlights: string[];
};

/**
 * Local HD stills in `public/services/` — commercial cleaning aesthetic
 * (uniformed crews, glossy floors, facilities in presentation condition).
 */
export const services: Service[] = [
  {
    title: "Commercial Cleaning",
    slug: "commercial-cleaning",
    summary:
      "Daily and periodic cleaning programmes built around your building's occupancy profile.",
    icon: Building2,
    art: "commercial",
    photo: "/services/commercial-cleaning.jpg",
    photoAlt:
      "Professional cleaner mopping a commercial corridor to a polished finish",
    featured: true,
    highlights: [
      "Tailored daily, weekly and periodic scopes",
      "After-hours and split-shift crews",
      "Digital sign-off on every attendance",
    ],
  },
  {
    title: "Facility Management",
    slug: "facility-management",
    summary:
      "Integrated soft services delivered under a single contract, a single account manager and a single invoice.",
    icon: Blocks,
    art: "infrastructure",
    photo: "/services/facility-management.jpg",
    photoAlt:
      "Facility and account leads coordinating integrated soft-services delivery",
    excludeFromOverview: true,
    highlights: [
      "Consolidated soft-services delivery",
      "Dedicated account management",
      "Consolidated national reporting",
    ],
  },
  {
    title: "Office Cleaning",
    slug: "office-cleaning",
    summary:
      "Presentation-led cleaning for tenancies where the lobby is the first thing a client sees.",
    icon: PanelsTopLeft,
    art: "commercial",
    photo: "/services/office-cleaning.jpg",
    photoAlt: "Cleaner mopping an office corridor for morning presentation",
    highlights: [
      "Front-of-house presentation standards",
      "Consumable management and restocking",
      "End-of-trip facility servicing",
    ],
  },
  {
    title: "Healthcare Cleaning",
    slug: "healthcare-cleaning",
    summary:
      "Infection-control cleaning for hospitals, day surgeries and aged care, audited against national standards.",
    icon: Stethoscope,
    art: "healthcare",
    photo: "/services/healthcare-cleaning.jpg",
    photoAlt:
      "Healthcare facility corridor held to clinical cleaning standards",
    featured: true,
    highlights: [
      "Colour-coded, zone-based methodology",
      "Vaccinated and screened personnel",
      "Auditable cleaning records",
    ],
  },
  {
    title: "Industrial Cleaning",
    slug: "industrial-cleaning",
    summary:
      "Heavy-duty cleaning for plant rooms, production floors and processing facilities.",
    icon: Factory,
    art: "industrial",
    photo: "/services/industrial-cleaning.jpg",
    photoAlt: "Industrial plant floor prepared for heavy-duty cleaning",
    highlights: [
      "Production-shutdown scheduling",
      "Confined space and working-at-heights crews",
      "Plant-safe chemical selection",
    ],
  },
  {
    title: "Shopping Centres",
    slug: "shopping-centres",
    summary:
      "Centre presentation across trading hours, from food courts to travelators and back-of-house.",
    icon: ShoppingBag,
    art: "retail",
    photo: "/services/shopping-centres.jpg",
    photoAlt: "Bright retail atrium maintained through trading hours",
    featured: true,
    highlights: [
      "Trading-hours response teams",
      "Food court and amenities programmes",
      "Car park and travelator detailing",
    ],
  },
  {
    title: "Pressure Washing",
    slug: "pressure-washing",
    summary:
      "Façades, hardstand, loading docks and car parks restored with controlled water reclamation.",
    icon: Droplets,
    art: "infrastructure",
    photo: "/hero/pressure-cleaning-poster.jpg",
    photoAlt: "Technician pressure washing a commercial exterior hard surface",
    highlights: [
      "Cold-water high-pressure systems",
      "Water capture and trade-waste compliance",
      "Chewing gum and oil stain removal",
    ],
  },
  {
    title: "Hot Pressure Washing",
    slug: "hot-pressure-washing",
    summary:
      "Heated high-pressure cleaning for hard surfaces carrying built-up grime, grease and traffic film.",
    icon: Flame,
    art: "industrial",
    photo: "/industries/industrial.jpg",
    photoAlt:
      "Operator pressure washing a factory floor beside heavy industrial plant",
    featured: true,
    highlights: [
      "Hot-water units for grease and ingrained grime",
      "Concrete, pavers, hardstand and loading docks",
      "Bin bays, wash bays and plant surrounds",
      "Water capture and trade-waste compliance",
      "Scheduled or one-off presentation cleans",
    ],
  },
  {
    title: "Window Cleaning",
    slug: "window-cleaning",
    summary:
      "Internal and external glazing kept streak-free with purified-water reach-and-wash systems.",
    icon: DoorOpen,
    art: "highrise",
    photo: "/services/window-cleaning.jpg",
    photoAlt: "Commercial glass façade ready for streak-free window cleaning",
    highlights: [
      "Pure-water pole systems to 20 metres",
      "Internal glazing and partition detailing",
      "Scheduled frequency programmes",
    ],
  },
  {
    title: "Carpet Cleaning",
    slug: "carpet-cleaning",
    summary:
      "Hot water extraction and encapsulation that extends the life of commercial floor coverings.",
    icon: Waves,
    art: "hospitality",
    photo: "/services/carpet-cleaning.jpg",
    photoAlt: "Professional carpet vacuuming and extraction in progress",
    highlights: [
      "Low-moisture encapsulation options",
      "Overnight drying schedules",
      "Spot and stain treatment programmes",
    ],
  },
  {
    title: "Strip & Seal",
    slug: "strip-and-seal",
    summary:
      "Vinyl and hard floor restoration with multi-coat protective sealing for long-term durability.",
    icon: Sparkles,
    art: "commercial",
    photo: "/services/strip-and-seal.jpg",
    photoAlt: "Glossy hard floor finish after commercial strip and seal",
    highlights: [
      "Full strip back to substrate",
      "Multi-coat commercial-grade sealers",
      "Slip-resistance considerations",
    ],
  },
  {
    title: "Industrial Sweeping and Scrubbing",
    slug: "industrial-sweeping-and-scrubbing",
    summary:
      "Mechanical sweeping and scrubbing that keeps warehouse, production and concourse floors clean and presentable.",
    icon: Brush,
    art: "industrial",
    photo: "/industries/public-infrastructure.jpg",
    photoAlt:
      "Operator running a commercial floor scrubbing machine across a hard floor",
    featured: true,
    highlights: [
      "Industrial floor sweeping for dust, debris and swarf",
      "Industrial floor scrubbing for ingrained soil and tyre marks",
      "Warehouses, production floors, concourses and hardstand",
      "Ride-on and walk-behind machines matched to the footprint",
      "Line-marking safe methodology",
      "Scheduled programmes or on-demand attendance",
    ],
  },
  {
    title: "Depot, Rail & Transport",
    slug: "rail-and-transport",
    summary:
      "Rail networks, depots and station precincts cleaned inside tight overnight possession windows.",
    icon: Train,
    art: "transport",
    photo: "/services/rail-and-transport.jpg",
    photoAlt: "Passenger train and depot assets cleaned inside overnight windows",
    featured: true,
    highlights: [
      "Overnight possession-window delivery",
      "Rail and depot safety-inducted crews",
      "Rolling stock, stations and depot facilities",
      "Graffiti removal and anti-graffiti coatings",
      "Wash bay, pit and driver amenity servicing",
    ],
  },
  {
    title: "Schools",
    slug: "schools",
    summary:
      "Classroom, gym and grounds cleaning scheduled around term time and holiday programmes.",
    icon: GraduationCap,
    art: "education",
    photo: "/services/schools.jpg",
    photoAlt: "School classroom prepared under a term-aligned cleaning programme",
    highlights: [
      "Working With Children checked staff",
      "Term-break deep clean programmes",
      "Low-toxicity product selection",
    ],
  },
  {
    title: "Childcare",
    slug: "childcare",
    summary:
      "Cleaning and hygiene programmes designed around early-learning regulations and child safety.",
    icon: ShieldPlus,
    art: "education",
    photo: "/services/childcare.jpg",
    photoAlt: "Early-learning room maintained with child-safe cleaning products",
    highlights: [
      "Toy and soft-surface hygiene routines",
      "Non-toxic, fragrance-free products",
      "Regulator-ready documentation",
    ],
  },
  {
    title: "Banks",
    slug: "banks",
    summary:
      "Discreet, security-conscious cleaning for branch networks and corporate banking floors.",
    icon: Landmark,
    art: "commercial",
    photo: "/services/banks.jpg",
    photoAlt: "Corporate banking floor cleaned under discreet after-hours protocols",
    highlights: [
      "Alarm and access protocol training",
      "Branch-network scheduling",
      "Confidential waste handling",
    ],
  },
  {
    title: "Warehouses",
    slug: "warehouses",
    summary:
      "Racking, mezzanine and hardstand cleaning that keeps distribution centres audit-ready.",
    icon: Package,
    art: "industrial",
    photo: "/services/warehouses.jpg",
    photoAlt: "Distribution warehouse aisle and racking cleaned for audit readiness",
    highlights: [
      "High-level racking dusting",
      "Forklift-aware safe work methods",
      "Dock and hardstand scrubbing",
    ],
  },
  {
    title: "Construction Cleans",
    slug: "construction-cleans",
    summary:
      "Builders, sparkle and handover cleans that get a project to practical completion on time.",
    icon: Construction,
    art: "manufacturing",
    photo: "/services/construction-cleans.jpg",
    photoAlt: "Construction interior prepared for builders and sparkle cleans",
    highlights: [
      "Rough, builders and sparkle stages",
      "Defect-driven re-clean response",
      "Handover-ready presentation",
    ],
  },
  {
    title: "Emergency Cleaning",
    slug: "emergency-cleaning",
    summary:
      "Rapid response for flood, spill, contamination and incident recovery, day or night.",
    icon: ClipboardCheck,
    art: "infrastructure",
    photo: "/services/emergency-cleaning.jpg",
    photoAlt: "Rapid-response cleaning supplies staged for emergency recovery",
    featured: true,
    highlights: [
      "Crews mobilised around the clock",
      "Flood, spill and biohazard response",
      "Insurer-ready incident reporting",
    ],
  },
];

/** The services promoted in the header mega-menu and sitemap. */
export const featuredServiceSlugs = services
  .filter((service) => service.featured)
  .map((service) => service.slug);

/** Services shown in the homepage "What We Do" overview. */
export const overviewServices = services.filter(
  (service) => !service.excludeFromOverview,
);

export const projectFilterIcon = Camera;

import type { LucideIcon } from "lucide-react";
import {
  Building,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Store,
  TrainFront,
  TrafficCone,
  Wrench,
} from "lucide-react";

export type Industry = {
  name: string;
  slug: string;
  blurb: string;
  icon: LucideIcon;
  /** Fallback abstract artwork in `public/art`. */
  art: string;
  /** Editorial photo for homepage + detail heroes. */
  photo: string;
  photoAlt: string;
  span?: "wide" | "tall" | "normal";
  stat?: { value: string; label: string };
  /** Long-form copy for the dedicated industry page. */
  detail: {
    headline: string;
    overview: string;
    challenges: string[];
    compliance: string[];
    scope: string[];
    outcomes: { value: string; label: string }[];
  };
};

/**
 * Local HD stills in `public/industries/` — cleaning-brand photography
 * of commercial facilities, clinical sites and public environments.
 */
export const industries: Industry[] = [
  {
    name: "Healthcare",
    slug: "healthcare",
    blurb:
      "Hospitals, day surgeries, medical centres and aged care, cleaned to infection-control standards with fully auditable records.",
    icon: HeartPulse,
    art: "healthcare",
    photo: "/industries/healthcare.jpg",
    photoAlt: "Uniformed cleaner mopping a hospital corridor with a flat mop beside a disinfectant trolley",
    span: "wide",
    stat: { value: "60+", label: "Healthcare sites" },
    detail: {
      headline: "Infection-control grade cleaning that survives audit day — and every night after.",
      overview:
        "Healthcare environments cannot treat cleaning as a soft cost. We run colour-coded methodology, validated chemistry and photographic QA across theatres, wards, day surgeries and aged care — with records your IPC team can actually use.",
      challenges: [
        "Terminal cleans between theatre lists without delaying the next case",
        "Isolation-room protocols that match your IPC policy, not a generic checklist",
        "Staff who understand clinical zones, PPE and documentation culture",
        "Evidence packs ready for accreditation and outbreak reviews",
      ],
      compliance: [
        "Infection-control aligned SOPs",
        "Police-checked, site-inducted operatives",
        "Chemical registers and SDS on every site",
        "Photographic audit trail by zone and shift",
      ],
      scope: [
        "Theatre and procedure-room terminal cleans",
        "Ward, clinic and ambulatory care presentation",
        "Aged-care residential and shared amenities",
        "Blood and body-fluid incident response",
        "Consumable restocking to par levels",
        "After-hours deep cleans and commissioning cleans",
      ],
      outcomes: [
        { value: "99.2%", label: "Avg. audit score" },
        { value: "60+", label: "Clinical sites" },
        { value: "24/7", label: "Escalation cover" },
      ],
    },
  },
  {
    name: "Government",
    slug: "government",
    blurb:
      "Departmental offices, courts and public facilities serviced by police-checked, security-cleared teams.",
    icon: Landmark,
    art: "government",
    photo: "/industries/government.jpg",
    photoAlt: "Uniformed cleaner vacuuming a marble civic lobby rug in a government building",
    stat: { value: "40+", label: "Government facilities" },
    detail: {
      headline: "Security-cleared teams for buildings the public trusts.",
      overview:
        "Government portfolios demand discretion, clearances and consistency across precincts. We mobilise police-checked crews, work inside access regimes, and report in the formats procurement and facilities already use.",
      challenges: [
        "Layered access control and escort requirements",
        "After-hours work around sittings, hearings and public events",
        "Multi-building portfolios with one accountable invoice",
        "Audit-ready labour and insurance documentation",
      ],
      compliance: [
        "National police checks on every operative",
        "Site-specific security inductions",
        "CM3 / contractor prequalification support",
        "SWMS and certificates of currency on request",
      ],
      scope: [
        "Departmental office and tenancy cleaning",
        "Courts, chambers and public waiting areas",
        "Civic precincts and amenities",
        "Secure-area cleans under escort",
        "Event and sitting-day surge support",
        "Portfolio reporting and KPI packs",
      ],
      outcomes: [
        { value: "40+", label: "Gov facilities" },
        { value: "100%", label: "Police-checked" },
        { value: "1", label: "Account team" },
      ],
    },
  },
  {
    name: "Transport",
    slug: "transport",
    blurb:
      "Rail networks, depots and station precincts turned around inside overnight possession windows.",
    icon: TrainFront,
    art: "transport",
    photo: "/industries/transport.jpg",
    photoAlt: "High-vis cleaner operating a floor scrubber on an airport terminal concourse",
    span: "tall",
    stat: { value: "24/7", label: "Depot coverage" },
    detail: {
      headline: "Overnight possession windows. Zero late handbacks.",
      overview:
        "Transport cleaning is a race against the timetable. We stage crews, chemicals and plant for rail and depot environments so rolling stock and stations hand back on time — every possession.",
      challenges: [
        "Four-hour overnight windows with no overrun tolerance",
        "Depot wash-bays and stabling roads under live operations",
        "Graffiti, biohazard and spill response mid-shift",
        "Fatigue-managed night crews across the network",
      ],
      compliance: [
        "Rail / depot inductions and track awareness",
        "Drug and alcohol testing regimes as required",
        "Possession and isolation procedures",
        "Digital attendance against unit / consist IDs",
      ],
      scope: [
        "Rolling-stock interior deep cleans",
        "Driver cab and saloon presentation",
        "Depot amenities and wash facilities",
        "Station precinct and interchange cleans",
        "Graffiti and etching response",
        "Emergency biohazard attendance",
      ],
      outcomes: [
        { value: "0", label: "Late handbacks*" },
        { value: "180", label: "Vehicles / night" },
        { value: "24/7", label: "Ops line" },
      ],
    },
  },
  {
    name: "Industrial",
    slug: "industrial",
    blurb:
      "Production floors, plant rooms and processing facilities cleaned around shutdown schedules.",
    icon: Factory,
    art: "industrial",
    photo: "/industries/industrial.jpg",
    photoAlt: "PPE-clad cleaner pressure-washing a factory floor beside heavy industrial machinery",
    stat: { value: "35+", label: "Industrial contracts" },
    detail: {
      headline: "Shutdown-ready cleaning that respects plant, product and permit-to-work.",
      overview:
        "Industrial sites need crews who understand exclusion zones, lock-out culture and production cadence. We clean around shutdowns, not through them — and leave floors, plant rooms and amenities ready for the next shift.",
      challenges: [
        "Working inside permit-to-work and hot-work envelopes",
        "Oil, coolant and particulate management on live floors",
        "Coordinating with maintenance windows measured in hours",
        "Food-adjacent and general industrial hygiene standards",
      ],
      compliance: [
        "Site inductions and high-risk licences as required",
        "SWMS for plant-room and height work",
        "Spill response kits staged on site",
        "Waste stream segregation and dockets",
      ],
      scope: [
        "Production floor scrubbing and degreasing",
        "Plant room and mezzanine cleans",
        "Amenity and crib-room presentation",
        "Shutdown deep cleans",
        "Spill and incident recovery",
        "Exterior hardstand pressure washing",
      ],
      outcomes: [
        { value: "35+", label: "Industrial sites" },
        { value: "40k m²", label: "Floors restored" },
        { value: "<2h", label: "Metro response" },
      ],
    },
  },
  {
    name: "Retail",
    slug: "retail",
    blurb:
      "Shopping centres and large-format retail kept presentable through full trading hours.",
    icon: Store,
    art: "retail",
    photo: "/industries/retail.jpg",
    photoAlt: "Uniformed cleaner mopping a supermarket aisle between stocked grocery shelves",
    stat: { value: "28", label: "Centres serviced" },
    detail: {
      headline: "Presentation that holds through peak trading — not just before open.",
      overview:
        "Retail is judged in the first ten metres. We run day-shift presence, food-court intensity cleans and overnight resets so centres stay camera-ready from open to close.",
      challenges: [
        "High foot traffic with continuous litter and spill load",
        "Food court grease and amenity pressure at lunch peaks",
        "Trading-hour noise and customer-path constraints",
        "Centre management KPIs visible to every retailer",
      ],
      compliance: [
        "Centre inductions and access protocols",
        "Public-facing uniform and conduct standards",
        "Chemical use compatible with indoor air quality",
        "Incident logging visible to centre ops",
      ],
      scope: [
        "Mall, arcade and entry presentation",
        "Food court and seating resets",
        "Amenities and parenting rooms",
        "Travelator and hard-floor programmes",
        "Overnight deep cleans",
        "Event and late-trading surge crews",
      ],
      outcomes: [
        { value: "28", label: "Centres" },
        { value: "62k", label: "Daily foot traffic*" },
        { value: "Day+", label: "Trading cover" },
      ],
    },
  },
  {
    name: "Education",
    slug: "education",
    blurb:
      "Schools, universities and childcare centres on term-aligned cleaning and deep-clean programmes.",
    icon: GraduationCap,
    art: "education",
    photo: "/industries/education.jpg",
    photoAlt: "Uniformed cleaner wiping classroom desks with disinfectant spray and a microfibre cloth",
    stat: { value: "90+", label: "Campuses" },
    detail: {
      headline: "Term-aligned programmes that keep campuses ready for every intake.",
      overview:
        "Education sites surge and empty with the calendar. We design frequencies around terms, exams and holidays — with childcare-safe chemistry and classroom resets that teachers notice.",
      challenges: [
        "Term-break deep cleans across large classroom inventories",
        "Childcare and early-learning product constraints",
        "Exam halls and event spaces with tight turnarounds",
        "Student amenity pressure during semester peaks",
      ],
      compliance: [
        "Working with Children checks where required",
        "Child-safe chemical selections",
        "School and campus inductions",
        "Holiday access and key control",
      ],
      scope: [
        "Classroom and lecture theatre cleans",
        "Childcare and early-learning centres",
        "Libraries, labs and shared amenities",
        "Term-break deep clean programmes",
        "Sports and assembly venue resets",
        "Campus precinct litter and entry presentation",
      ],
      outcomes: [
        { value: "90+", label: "Campuses" },
        { value: "Term", label: "Aligned plans" },
        { value: "WWCC", label: "Where required" },
      ],
    },
  },
  {
    name: "Commercial Offices",
    slug: "commercial-offices",
    blurb:
      "A-grade towers and suburban office parks with presentation standards that hold up at reception.",
    icon: Building,
    art: "commercial",
    photo: "/industries/commercial-offices.jpg",
    photoAlt: "Uniformed cleaner vacuuming carpet between desks in a modern open-plan office",
    span: "wide",
    stat: { value: "180+", label: "Office buildings" },
    detail: {
      headline: "Lobby-first presentation for portfolios that are judged at reception.",
      overview:
        "Commercial tenants feel cleaning quality before 9am. We protect lobby theatre, end-of-trip facilities and tenancy presentation across single towers and multi-site portfolios — under one account lead.",
      challenges: [
        "A-grade lobby standards under daily visitor volume",
        "End-of-trip, wellness and amenity expectations",
        "Multi-tenant buildings with varied access windows",
        "Portfolio consistency across CBD and suburban assets",
      ],
      compliance: [
        "Building inductions and contractor passes",
        "After-hours access and alarm protocols",
        "Green-star aligned product options",
        "Tenant-sensitive noise and fragrance controls",
      ],
      scope: [
        "Lobby, lift and common-area presentation",
        "Tenancy office cleaning",
        "End-of-trip and wellness facilities",
        "Boardroom and client-suite resets",
        "Periodic carpet and hard-floor care",
        "Facade and podium pressure washing",
      ],
      outcomes: [
        { value: "180+", label: "Buildings" },
        { value: "11", label: "Sites / mobilisation*" },
        { value: "1", label: "Invoice model" },
      ],
    },
  },
  {
    name: "Manufacturing",
    slug: "manufacturing",
    blurb:
      "Food-grade and general manufacturing environments with compliance-driven methodology.",
    icon: Wrench,
    art: "manufacturing",
    photo: "/industries/manufacturing.jpg",
    photoAlt: "Food-grade cleaner sanitising a stainless-steel production and packaging line",
    stat: { value: "22", label: "Plants" },
    detail: {
      headline: "Food-grade discipline for plants where contamination is a business risk.",
      overview:
        "Manufacturing cleaning sits next to quality systems. We align methodology to your HACCP / QA boundaries, clean within production rhythms, and document what auditors ask for.",
      challenges: [
        "Segregating food-grade and non-food zones",
        "Allergen and foreign-body awareness",
        "Cleaning that does not interrupt OEE targets",
        "Traceable sanitation records",
      ],
      compliance: [
        "Food-safe chemistry where specified",
        "Zone colour-coding and utensil control",
        "Visitor and contractor hygiene rules",
        "Sanitation logs by area and shift",
      ],
      scope: [
        "Production and packaging area cleans",
        "Change rooms and hygiene stations",
        "Warehouse and dispatch floors",
        "Periodic deep sanitation",
        "Spill response and hold-release support",
        "Exterior yards and loading docks",
      ],
      outcomes: [
        { value: "22", label: "Plants" },
        { value: "QA", label: "Aligned logs" },
        { value: "Zone", label: "Colour control" },
      ],
    },
  },
  {
    name: "Hospitality",
    slug: "hospitality",
    blurb:
      "Hotels, venues and function spaces where turnaround time and presentation are non-negotiable.",
    icon: Hotel,
    art: "hospitality",
    photo: "/industries/hospitality.jpg",
    photoAlt: "Uniformed cleaner vacuuming a luxury hotel lobby rug beside the reception desk",
    stat: { value: "45", label: "Venues" },
    detail: {
      headline: "Turnaround theatre for hotels and venues that sell on first impressions.",
      overview:
        "Hospitality lives on speed and polish. We support room turns, function changeovers and public-area standards so guests never see the work — only the result.",
      challenges: [
        "Same-day function room changeovers",
        "Peak check-in / check-out pressure",
        "F&B spill and amenity intensity",
        "Brand presentation standards across properties",
      ],
      compliance: [
        "Property inductions and key control",
        "Guest-facing conduct standards",
        "Chemical compatibility with finishes",
        "After-event waste and recycling streams",
      ],
      scope: [
        "Public lobby and corridor presentation",
        "Function and ballroom changeovers",
        "Back-of-house and staff amenity cleans",
        "Pool deck and wellness areas",
        "Event surge crews",
        "Periodic deep cleans between seasons",
      ],
      outcomes: [
        { value: "45", label: "Venues" },
        { value: "Same-day", label: "Changeovers" },
        { value: "Brand", label: "Spec aligned" },
      ],
    },
  },
  {
    name: "Public Infrastructure",
    slug: "public-infrastructure",
    blurb:
      "Interchanges, civic precincts and public amenities maintained for high-volume daily use.",
    icon: TrafficCone,
    art: "infrastructure",
    photo: "/industries/public-infrastructure.jpg",
    photoAlt: "High-vis cleaner operating a floor scrubber in a public transit station concourse",
    stat: { value: "70+", label: "Public assets" },
    detail: {
      headline: "High-volume public assets kept usable, safe and presentable — every day.",
      overview:
        "Interchanges and civic precincts take a beating. We schedule for peak flows, manage amenities under load, and respond fast when public spaces need recovery.",
      challenges: [
        "Continuous public use with limited closure windows",
        "Amenity vandalism and rapid recovery",
        "Weather-exposed hardstands and entries",
        "Multi-stakeholder reporting (operators, councils, precincts)",
      ],
      compliance: [
        "Public-space SWMS and traffic awareness",
        "Rapid biohazard and sharps protocols",
        "Waste contracts and dockets",
        "Stakeholder-ready daily logs",
      ],
      scope: [
        "Interchange and concourse cleaning",
        "Public amenities and parenting rooms",
        "Civic plaza and precinct presentation",
        "Hardstand and entry pressure washing",
        "Graffiti response",
        "Event and peak-day surge support",
      ],
      outcomes: [
        { value: "70+", label: "Public assets" },
        { value: "Peak", label: "Day cover" },
        { value: "<2h", label: "Metro attend" },
      ],
    },
  },
];

export function getIndustry(slug: string) {
  return industries.find((item) => item.slug === slug);
}

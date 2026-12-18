import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  Brush,
  Building2,
  Clock,
  Cpu,
  Droplets,
  FileSearch,
  Flame,
  GraduationCap,
  Leaf,
  MapPinned,
  Recycle,
  Rocket,
  ScrollText,
  ShieldCheck,
  Siren,
  Target,
  UsersRound,
} from "lucide-react";

/* -------------------------------------------------------------------------
 * Hero
 * ---------------------------------------------------------------------- */

export const heroStats = [
  { value: 100, suffix: "+", label: "Sites Serviced" },
  { value: 100, suffix: "+", label: "Employees" },
  { value: 95, suffix: "%", label: "Client Retention" },
  { value: 24, suffix: "/7", label: "Support", isLiteral: true },
] as const;

export const heroBadges = [
  { label: "CM3 Certified", icon: BadgeCheck },
  { label: "Fully Insured", icon: ShieldCheck },
  { label: "National Coverage", icon: MapPinned },
  { label: "Eco Friendly", icon: Leaf },
] as const;

/* -------------------------------------------------------------------------
 * Trusted by — PLACEHOLDER client names. Swap for real logos in
 * `public/brand/clients` and update `logo` to the file name.
 * ---------------------------------------------------------------------- */

export type ClientLogo = { name: string; sector: string };

export const clientLogos: ClientLogo[] = [
  { name: "Meridian Health", sector: "Healthcare" },
  { name: "Statewide Rail", sector: "Transport" },
  { name: "Harbour Point", sector: "Retail" },
  { name: "Northbridge Group", sector: "Commercial" },
  { name: "Civic Partners", sector: "Government" },
  { name: "Arcadia Centres", sector: "Retail" },
  { name: "Ironvale Logistics", sector: "Industrial" },
  { name: "Bayline Transit", sector: "Transport" },
  { name: "Kingsmere Estates", sector: "Commercial" },
  { name: "Summit Education", sector: "Education" },
  { name: "Foreland Manufacturing", sector: "Manufacturing" },
  { name: "Aurelia Hotels", sector: "Hospitality" },
];

/* -------------------------------------------------------------------------
 * About — editorial photography + narrative
 * ---------------------------------------------------------------------- */

export const aboutPhotos = {
  tower: {
    src: "/about/tower-dusk.jpg",
    alt: "Looking up at dark-glass corporate towers — the scale of commercial portfolios we maintain",
  },
  lobby: {
    src: "/about/lobby-light.jpg",
    alt: "Pristine modern office corridor with polished floors and glass-walled suites",
  },
  workspace: {
    src: "/about/workspace.jpg",
    alt: "Uniformed cleaner mopping a polished commercial lobby to presentation standard",
  },
  team: {
    src: "/hero/healthcare-cleaning-poster.jpg",
    alt: "Crew member in full PPE coverall and respirator for clinical-grade facility work",
  },
  healthcare: {
    src: "/services/healthcare-cleaning.jpg",
    alt: "Pristine healthcare reception held to clinical cleaning and hygiene standards",
  },
  hero: {
    src: "/hero/man-vacuuming.jpg",
    alt: "Young cleaner vacuuming a commercial floor with a canister vacuum",
  },
  mop: {
    src: "/about/janitor-cart.jpg",
    alt: "Uniformed cleaner with a fully stocked janitorial cart in a commercial facility hallway",
  },
  floor: {
    src: "/hero/glass-cleaning-poster.jpg",
    alt: "Professional cleaner detailing floor-to-ceiling glass with commercial window tools",
  },
  supplies: {
    src: "/about/ops-supplies.jpg",
    alt: "Gloved hands disinfecting a surface with professional cleaning solution",
  },
  hubAdelaide: {
    src: "/about/hub-adelaide.jpg",
    alt: "Bright commercial office interior — Adelaide HQ delivery standard",
  },
  hubAuckland: {
    src: "/about/hub-auckland.jpg",
    alt: "Modern facility interior — Auckland hub programmes under the same standard",
  },
  /** Editorial collage / dual-frame plates */
  squeegee: {
    src: "/about/office-mop-alt.jpg",
    alt: "Gloved hand squeegeeing soapy glass in a bright commercial facility washroom",
  },
  desk: {
    src: "/hero/commercial-cleaning-poster.jpg",
    alt: "Close-up of commercial desk sanitisation with spray bottle and microfibre cloth",
  },
  warehouse: {
    src: "/services/warehouses.jpg",
    alt: "Organised industrial warehouse interior maintained to commercial facility standards",
  },
  corridor: {
    src: "/services/window-cleaning.jpg",
    alt: "Polished commercial office hallway with glass partitions ready for presentation",
  },
} as const;

export const timeline = [
  {
    year: "2011",
    title: "Founded",
    body: "Synergy begins with a single commercial cleaning contract and a two-person crew.",
  },
  {
    year: "2014",
    title: "Integrated soft services",
    body: "First facility-management scope consolidates cleaning and soft services under one accountable model.",
  },
  {
    year: "2017",
    title: "Transport division",
    body: "Rail and depot capability built around overnight possession windows — precision timing, zero drift.",
  },
  {
    year: "2020",
    title: "Healthcare standard",
    body: "Infection-control methodology formalised across hospital and aged-care programmes.",
  },
  {
    year: "2023",
    title: "National AU footprint",
    body: "Operations across every mainland capital, with head office leadership anchored in Adelaide.",
  },
  {
    year: "2026",
    title: "AU + NZ delivery",
    body: "Auckland hub live for New Zealand portfolios, with live QA, digital attendance and client dashboards.",
  },
] as const;

export const missionVision = [
  {
    key: "mission",
    icon: Target,
    heading: "Mission",
    body: "Deliver facility services operations directors never have to chase — consistent, documented, and held to standard on every shift across AU and NZ.",
  },
  {
    key: "vision",
    icon: Rocket,
    heading: "Vision",
    body: "Be the first call for infrastructure and commercial portfolios that cannot afford a bad night — trusted, national, quietly exacting.",
  },
] as const;

export const coreValues = [
  {
    icon: ShieldCheck,
    title: "Accountability",
    body: "Every attendance logged, timestamped and auditable. If something is missed, you hear it from us first.",
  },
  {
    icon: Award,
    title: "Craft",
    body: "Cleaning is a trade. We train to a standard and hold it on the night shift as firmly as the day.",
  },
  {
    icon: UsersRound,
    title: "People",
    body: "Directly employed, properly paid, properly inducted. Low turnover is why presentation stays consistent.",
  },
  {
    icon: Recycle,
    title: "Stewardship",
    body: "Lower-impact chemistry, measured water use, and waste streams that are actually separated and reported.",
  },
] as const;

export const aboutHubs = [
  {
    region: "Australia",
    short: "AU",
    city: "Adelaide",
    role: "Head office",
    body: "National leadership, account governance and portfolio oversight run from Adelaide — with crews and supervisors across every mainland capital.",
    photo: aboutPhotos.hubAdelaide,
  },
  {
    region: "New Zealand",
    short: "NZ",
    city: "Auckland",
    role: "Regional hub",
    body: "Our Auckland hub anchors NZ delivery — the same standards, reporting and escalation discipline as the Australian network.",
    photo: aboutPhotos.hubAuckland,
  },
] as const;

/* -------------------------------------------------------------------------
 * Why choose us
 * ---------------------------------------------------------------------- */

export const differentiators = [
  {
    icon: Clock,
    metric: "24/7",
    title: "Always Available",
    body: "A staffed operations line, not a voicemail. Escalations reach a decision-maker at any hour.",
  },
  {
    icon: Siren,
    metric: "< 2 hrs",
    title: "Rapid Response",
    body: "Metro emergency attendance inside two hours, backed by regionally distributed crews and stock.",
  },
  {
    icon: GraduationCap,
    metric: "100%",
    title: "Fully Trained Staff",
    body: "Every operative inducted, police-checked and signed off on the specific site before first shift.",
  },
  {
    icon: FileSearch,
    metric: "Monthly",
    title: "Quality Assurance",
    body: "Scored site audits with photographic evidence, trended over time and shared in your dashboard.",
  },
  {
    icon: Cpu,
    metric: "Live",
    title: "Technology Driven",
    body: "Digital attendance, QR-verified task completion and a client portal showing real-time status.",
  },
] as const;

/* -------------------------------------------------------------------------
 * Plant and equipment
 *
 * Descriptions are deliberately capability-level. Do not add model specs
 * (tank volumes, cleaning widths, run times) unless they are sourced from
 * the manufacturer's current documentation.
 * ---------------------------------------------------------------------- */

export const equipment = {
  headline: {
    name: "Nilfisk CS7000 Hybrid",
    category: "Combination sweeper-scrubber",
    /**
     * Illustrative of ride-on scrubbing work, not a photo of the CS7000
     * itself — swap in a manufacturer or on-site shot when one is available.
     */
    photo: {
      src: "/industries/industrial-alt.jpg",
      alt: "Operator running a ride-on floor scrubber across a large indoor floor",
      caption: "Ride-on scrubbing",
      captionDetail: "Large-floor programmes",
    },
    body: "The CS7000 Hybrid is a ride-on combination machine: it sweeps and scrubs in a single pass rather than requiring two separate runs over the same floor. Its hybrid drive system is the reason we can put it into indoor industrial and warehouse environments as well as larger open hardstand.",
    relevance:
      "On large industrial floors the time cost is the number of passes, not the machine. Sweeping and scrubbing together halves the travel over the same area, which is what makes a full production floor or distribution centre achievable inside a single shift window.",
    points: [
      "Sweeps and scrubs in one pass",
      "Ride-on format for large floor areas",
      "Suited to warehouses, production floors and concourses",
      "Operated by trained, site-inducted crews",
    ],
  },
  support: [
    {
      icon: Brush,
      title: "Walk-behind scrubbers",
      body: "Smaller footprints, aisles and back-of-house areas where a ride-on cannot track.",
    },
    {
      icon: Flame,
      title: "Hot-water pressure units",
      body: "Heated high-pressure cleaning for hardstand, bin bays, wash bays and plant surrounds.",
    },
    {
      icon: Droplets,
      title: "Water capture",
      body: "Reclamation and trade-waste-compliant disposal on external pressure washing.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------
 * Certifications
 * ---------------------------------------------------------------------- */

export const certifications = [
  {
    name: "CM3 Certified",
    icon: BadgeCheck,
    body: "Independently pre-qualified for contractor health and safety across client procurement panels.",
  },
  {
    name: "Police Checks",
    icon: ShieldCheck,
    body: "National criminal history checks held for every operative, renewed on a rolling schedule.",
  },
  {
    name: "Working at Heights",
    icon: Building2,
    body: "Height-safety trained crews for façade, atrium and rooftop works with current tickets.",
  },
  {
    name: "Public Liability",
    icon: ScrollText,
    body: "$20M public liability plus workers compensation, with certificates of currency on request.",
  },
  {
    name: "Eco Products",
    icon: Leaf,
    body: "Third-party certified low-impact chemistry as the default across all standard scopes.",
  },
] as const;

/* -------------------------------------------------------------------------
 * Testimonials — PLACEHOLDER attributions.
 * ---------------------------------------------------------------------- */

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  source: "Google" | "Direct" | "Video";
  /** Present on video testimonials only. */
  videoLabel?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We moved eleven sites across to Synergy in a single mobilisation and did not field one tenant complaint. The transition plan was the most thorough we have been shown.",
    author: "Placeholder Name",
    role: "Head of Property",
    company: "Northbridge Group",
    rating: 5,
    source: "Google",
  },
  {
    quote:
      "The overnight possession windows are unforgiving and they have never handed a platform back late. That reliability is the whole contract for us.",
    author: "Placeholder Name",
    role: "Operations Manager",
    company: "Statewide Rail",
    rating: 5,
    source: "Direct",
  },
  {
    quote:
      "Infection control auditors ask for evidence and we can produce it on the spot. That alone changed our relationship with the cleaning contract.",
    author: "Placeholder Name",
    role: "Facilities Director",
    company: "Meridian Health",
    rating: 5,
    source: "Video",
    videoLabel: "2:14 — Meridian Health case study",
  },
  {
    quote:
      "Trading-hours presentation in a centre this size is relentless. Their day crew is visible, quick and genuinely good with the public.",
    author: "Placeholder Name",
    role: "Centre Manager",
    company: "Harbour Point",
    rating: 5,
    source: "Google",
  },
  {
    quote:
      "The monthly audit scores gave our board something they had never had before — an actual number for cleaning performance across the portfolio.",
    author: "Placeholder Name",
    role: "General Manager",
    company: "Civic Partners",
    rating: 5,
    source: "Direct",
  },
  {
    quote:
      "A burst main flooded the ground floor at 2am. They had six people on site before our own duty manager arrived.",
    author: "Placeholder Name",
    role: "Building Manager",
    company: "Kingsmere Estates",
    rating: 5,
    source: "Video",
    videoLabel: "1:47 — Emergency response",
  },
];

/* -------------------------------------------------------------------------
 * FAQ
 * ---------------------------------------------------------------------- */

export const faqs = [
  {
    question: "What areas of Australia do you service?",
    answer:
      "We operate in every mainland capital — Melbourne, Sydney, Brisbane, Adelaide, Perth and Canberra — plus Tasmania, along with the surrounding metropolitan and major regional corridors. National portfolios are run from a single account management team so you are not repeating yourself in each state.",
  },
  {
    question: "How quickly can you mobilise a new site?",
    answer:
      "A standard commercial site can be mobilised in two to four weeks, which covers rostering, inductions, access control and equipment staging. Where a contract is failing and needs immediate cover, we have taken sites over inside 72 hours.",
  },
  {
    question: "Are your staff employed directly or subcontracted?",
    answer:
      "Directly employed. Every operative is on our payroll, police-checked, inducted and signed off on the specific site before their first shift. We do not layer subcontractors, because that is where accountability disappears.",
  },
  {
    question: "What insurance and certification do you hold?",
    answer:
      "$20M public liability, full workers compensation cover, and CM3 contractor pre-qualification. Every operative holds a current national police check, and height-safety tickets are held where the scope calls for them. Certificates of currency are available on request.",
  },
  {
    question: "How do you measure and report on quality?",
    answer:
      "Scored site audits against your specific scope, supported by photographic evidence and tracked corrective actions. Results feed a client portal, and we run a formal performance review each quarter where the trend data reshapes the scope.",
  },
  {
    question: "Can you handle after-hours and emergency work?",
    answer:
      "Yes. Call 0489 055 055 — the operations line is staffed around the clock and reaches a decision-maker, not a message bank. Metropolitan emergency attendance is inside two hours for flood, spill, contamination and incident recovery.",
  },
  {
    question: "What does your environmental programme actually involve?",
    answer:
      "Third-party certified low-impact chemistry as the default, measured dilution control to cut chemical volume, water reclamation on pressure washing, and separated waste streams with reporting per site. You get the numbers, not just the claim.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "Pricing is built from a physical site walkthrough — measured areas, agreed frequencies, staffing hours and consumables, itemised so you can see what each element costs. No bundled line items, and no variation for work that was always in scope.",
  },
] as const;

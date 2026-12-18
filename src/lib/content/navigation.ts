export type NavChild = { label: string; href: string; blurb?: string };

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

/**
 * Home carries the company profile; About carries the original collage
 * hero and the standards we work to.
 */
export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Commercial Cleaning",
        href: "/services/commercial-cleaning",
        blurb: "Daily and periodic programmes for office portfolios.",
      },
      {
        label: "Facility Management",
        href: "/services/facility-management",
        blurb: "Integrated soft services under one contract.",
      },
      {
        label: "Hot Pressure Washing",
        href: "/services/hot-pressure-washing",
        blurb: "Heated high-pressure cleaning for built-up grime.",
      },
      {
        label: "Industrial Sweeping and Scrubbing",
        href: "/services/industrial-sweeping-and-scrubbing",
        blurb: "Mechanical sweeping and scrubbing for industrial floors.",
      },
      {
        label: "Pressure Washing",
        href: "/services/pressure-washing",
        blurb: "Façades, hardstand, car parks and loading docks.",
      },
      {
        label: "Window Cleaning",
        href: "/services/window-cleaning",
        blurb: "Internal and external glazing, reach-and-wash systems.",
      },
      {
        label: "Carpet Cleaning",
        href: "/services/carpet-cleaning",
        blurb: "Hot water extraction and encapsulation.",
      },
      {
        label: "Strip & Seal",
        href: "/services/strip-and-seal",
        blurb: "Hard floor restoration and protective coatings.",
      },
      {
        label: "Depot, Rail & Transport",
        href: "/services/rail-and-transport",
        blurb: "Rail networks, depots and station precincts.",
      },
      {
        label: "Healthcare Cleaning",
        href: "/services/healthcare-cleaning",
        blurb: "Infection-control cleaning to national standards.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Transport", href: "/industries/transport" },
      { label: "Industrial", href: "/industries/industrial" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    heading: "Services",
    links: [
      { label: "Commercial Cleaning", href: "/services/commercial-cleaning" },
      { label: "Facility Management", href: "/services/facility-management" },
      { label: "Healthcare Cleaning", href: "/services/healthcare-cleaning" },
      { label: "Depot, Rail & Transport", href: "/services/rail-and-transport" },
      { label: "Hot Pressure Washing", href: "/services/hot-pressure-washing" },
      {
        label: "Industrial Sweeping and Scrubbing",
        href: "/services/industrial-sweeping-and-scrubbing",
      },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Transport", href: "/industries/transport" },
      { label: "Industrial", href: "/industries/industrial" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Education", href: "/industries/education" },
      { label: "Commercial Offices", href: "/industries/commercial-offices" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Request a Quote", href: "/request-a-quote" },
    ],
  },
] as const;

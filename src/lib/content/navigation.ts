export type NavChild = { label: string; href: string; blurb?: string };

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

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
        label: "Pressure Washing",
        href: "/services/pressure-washing",
        blurb: "Façades, hardstand, car parks and loading docks.",
      },
      {
        label: "Window Cleaning",
        href: "/services/window-cleaning",
        blurb: "Reach-and-wash through to rope access high rise.",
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
      { label: "Government", href: "/industries/government" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Education", href: "/industries/education" },
      { label: "Transport", href: "/industries/transport" },
      { label: "Industrial", href: "/industries/industrial" },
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
      { label: "Pressure Washing", href: "/services/pressure-washing" },
      { label: "Window Cleaning", href: "/services/window-cleaning" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Government", href: "/industries/government" },
      { label: "Transport", href: "/industries/transport" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Education", href: "/industries/education" },
      { label: "Industrial", href: "/industries/industrial" },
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
    ],
  },
] as const;

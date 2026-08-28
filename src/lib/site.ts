/* ============================================================================
 * ⚠️  PLACEHOLDER BUSINESS DETAILS
 *
 * Every value in the PLACEHOLDER block below is invented. Replace them before
 * this site goes anywhere near production. They are deliberately prefixed or
 * flagged so you can grep the repo for "PLACEHOLDER" and find every one.
 * ========================================================================= */

export const PLACEHOLDER = {
  phone: "0489 055 055",
  phoneHref: "tel:0489055055",
  emergencyPhone: "0489 055 055",
  emergencyPhoneHref: "tel:0489055055",
  email: "admin@synergyms.com.au",
  quotesEmail: "admin@synergyms.com.au",
  careersEmail: "admin@synergyms.com.au",
  abn: "00 000 000 000",
  acn: "000 000 000",
  domain: "synergyms.com.au",
} as const;

export const siteConfig = {
  name: "Synergy Maintenance Services",
  shortName: "Synergy",
  url: `https://www.${PLACEHOLDER.domain}`,
  tagline: "Commercial Cleaning & Facility Maintenance Across Australia",
  description:
    "Synergy Maintenance Services delivers premium commercial cleaning, transport infrastructure maintenance, industrial services, healthcare cleaning and integrated facility management across Australia.",
  locale: "en_AU",
  contact: PLACEHOLDER,
} as const;

export type OfficeLocation = {
  city: string;
  state: string;
  addressLines: string[];
  /** PLACEHOLDER coordinates — roughly the CBD of each city. */
  coordinates: { lat: number; lng: number };
  isHeadOffice?: boolean;
};

export const locations: OfficeLocation[] = [
  {
    city: "Adelaide",
    state: "SA",
    addressLines: ["Level 0, 000 Placeholder Street", "Adelaide SA 5000"],
    coordinates: { lat: -34.9285, lng: 138.6007 },
    isHeadOffice: true,
  },
  {
    city: "Melbourne",
    state: "VIC",
    addressLines: ["Level 0, 000 Placeholder Street", "Melbourne VIC 3000"],
    coordinates: { lat: -37.8136, lng: 144.9631 },
  },
  {
    city: "Sydney",
    state: "NSW",
    addressLines: ["Level 0, 000 Placeholder Street", "Sydney NSW 2000"],
    coordinates: { lat: -33.8688, lng: 151.2093 },
  },
  {
    city: "Brisbane",
    state: "QLD",
    addressLines: ["Level 0, 000 Placeholder Street", "Brisbane QLD 4000"],
    coordinates: { lat: -27.4698, lng: 153.0251 },
  },
  {
    city: "Perth",
    state: "WA",
    addressLines: ["Level 0, 000 Placeholder Street", "Perth WA 6000"],
    coordinates: { lat: -31.9523, lng: 115.8613 },
  },
  {
    city: "Canberra",
    state: "ACT",
    addressLines: ["Level 0, 000 Placeholder Street", "Canberra ACT 2600"],
    coordinates: { lat: -35.2809, lng: 149.13 },
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/synergy-maintenance-service/" },
  { label: "WhatsApp", href: "https://wa.me/61489055055" },
] as const;
 
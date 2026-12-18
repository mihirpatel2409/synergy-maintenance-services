/* ============================================================================
 * ⚠️  PLACEHOLDER BUSINESS DETAILS
 *
 * Values in the PLACEHOLDER block below that are still invented are marked
 * individually. Replace them before this site goes anywhere near production.
 * Grep the repo for "PLACEHOLDER" to find every one.
 * ========================================================================= */

export const PLACEHOLDER = {
  phone: "0489 055 055",
  phoneHref: "tel:0489055055",
  emergencyPhone: "0489 055 055",
  emergencyPhoneHref: "tel:0489055055",
  email: "admin@synergyms.com.au",
  quotesEmail: "admin@synergyms.com.au",
  careersEmail: "admin@synergyms.com.au",
  /** PLACEHOLDER — still invented. */
  abn: "00 000 000 000",
  /** PLACEHOLDER — still invented. */
  acn: "000 000 000",
  domain: "synergyms.com.au",
} as const;

export const siteConfig = {
  name: "Synergy Maintenance Services",
  shortName: "Synergy",
  url: `https://www.${PLACEHOLDER.domain}`,
  tagline: "Commercial & Industrial Cleaning",
  description:
    "Synergy Maintenance Services provides professional commercial and industrial cleaning solutions across Australia. Explore our services, capabilities and cleaning solutions.",
  locale: "en_AU",
  contact: PLACEHOLDER,
} as const;

/** Registered business address — used in the footer, contact page and JSON-LD. */
export const headOfficeAddress = {
  street: "1 Raymond Avenue",
  suburb: "North Plympton",
  state: "SA",
  postcode: "5037",
  country: "Australia",
  countryCode: "AU",
  lines: ["1 Raymond Avenue", "North Plympton SA 5037", "Australia"],
} as const;

export type OfficeLocation = {
  city: string;
  state: string;
  /** Street address — head office only. Coverage locations have none. */
  addressLines?: string[];
  /** Approximate coordinates used to place the pin on the coverage map. */
  coordinates: { lat: number; lng: number };
  isHeadOffice?: boolean;
  /** Entry names a whole state rather than a city, so skip the state suffix. */
  isStatewide?: boolean;
};

/**
 * Head office first, then the service-coverage network. Tasmania closes the
 * list — keep it last so the footer coverage strip and map read in order.
 */
export const locations: OfficeLocation[] = [
  {
    city: "Adelaide",
    state: "SA",
    addressLines: [...headOfficeAddress.lines],
    coordinates: { lat: -34.9566, lng: 138.552 },
    isHeadOffice: true,
  },
  {
    city: "Melbourne",
    state: "VIC",
    coordinates: { lat: -37.8136, lng: 144.9631 },
  },
  {
    city: "Sydney",
    state: "NSW",
    coordinates: { lat: -33.8688, lng: 151.2093 },
  },
  {
    city: "Brisbane",
    state: "QLD",
    coordinates: { lat: -27.4698, lng: 153.0251 },
  },
  {
    city: "Perth",
    state: "WA",
    coordinates: { lat: -31.9523, lng: 115.8613 },
  },
  {
    city: "Canberra",
    state: "ACT",
    coordinates: { lat: -35.2809, lng: 149.13 },
  },
  {
    city: "Tasmania",
    state: "TAS",
    coordinates: { lat: -42.8821, lng: 147.3272 },
    isStatewide: true,
  },
];

/**
 * LinkedIn resolves to the verified Synergy Maintenance Services company page
 * (organisation 105063477, Adelaide SA).
 */
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/synergy-maintenance-service/" },
  { label: "WhatsApp", href: "https://wa.me/61489055055" },
] as const;

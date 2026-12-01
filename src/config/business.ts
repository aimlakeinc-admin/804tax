/**
 * Central business configuration — do not hardcode contact details elsewhere.
 * Location verification flags require client sign-off before production local SEO.
 */
/** Update annually or at launch */
export const copyrightYear = 2026;

export const business = {
  legalName: "804 Tax & Accounting Inc.",
  brandName: "804 Tax",
  domain: "https://804tax.ca",
  phone: "+1 905-599-8804",
  phoneTel: "+19055998804",
  email: "info@804tax.com",
  consultationEmail: "info@804tax.com",
  tagline: "Tax · Accounting · Business Advisory",
  social: {
    instagram: "https://www.instagram.com/804taxexperts/",
    // Add verified profiles only after client confirmation
    linkedin: undefined as string | undefined,
    googleBusiness: undefined as string | undefined,
  },
  hours: {
    label: "Monday – Friday",
    detail: "9:00 AM – 6:00 PM",
    note: "Evening and weekend appointments available by request.",
  },
  serviceAreas: [
    "Toronto",
    "Scarborough",
    "North York",
    "Mississauga",
    "Greater Toronto Area",
  ],
} as const;

export type OfficeLocation = {
  id: string;
  slug: string;
  name: string;
  /** Must be true before publishing location pages, maps SD, and directory listings */
  clientVerified: boolean;
  address: {
    street: string;
    suite?: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  formatted: string;
  mapsQuery: string;
  parkingNote?: string;
  isPrimary: boolean;
};

export const locations: OfficeLocation[] = [
  {
    id: "toronto",
    slug: "toronto",
    name: "Toronto Office",
    clientVerified: true,
    address: {
      street: "1468 Victoria Park Avenue",
      suite: "Suite 104",
      city: "Toronto",
      province: "Ontario",
      postalCode: "M4A 2M2",
      country: "Canada",
    },
    formatted:
      "1468 Victoria Park Avenue, Suite 104, Toronto, Ontario, M4A 2M2, Canada",
    mapsQuery: "1468+Victoria+Park+Avenue+Suite+104+Toronto+ON",
    parkingNote: "Confirm parking details with our team when booking.",
    isPrimary: true,
  },
  {
    id: "mississauga",
    slug: "mississauga",
    name: "Mississauga Office",
    /** Pending client confirmation — do not publish until verified */
    clientVerified: false,
    address: {
      street: "3465 Platinum Drive",
      suite: "Unit 208",
      city: "Mississauga",
      province: "Ontario",
      postalCode: "L5M 2S1",
      country: "Canada",
    },
    formatted:
      "Unit 208, 3465 Platinum Drive, Mississauga, Ontario, L5M 2S1, Canada",
    mapsQuery: "3465+Platinum+Drive+Unit+208+Mississauga+ON",
    isPrimary: false,
  },
];

export const publishedLocations = () =>
  locations.filter((loc) => loc.clientVerified);
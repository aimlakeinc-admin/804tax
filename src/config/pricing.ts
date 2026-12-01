/**
 * Pricing requires client approval before publishing final amounts on production.
 * Set `published: true` only after explicit client sign-off.
 */
export const pricingRequiresClientApproval = true;

export type PricingTier = {
  id: string;
  name: string;
  description: string;
  startingAt?: string;
  items: { label: string; value: string; note?: string }[];
  footnote?: string;
};

export const pricingCategories: {
  id: string;
  title: string;
  tiers: PricingTier[];
}[] = [
  {
    id: "personal-tax",
    title: "Personal Tax",
    tiers: [
      {
        id: "t1-simple",
        name: "Personal T1 Return",
        description:
          "Standard employment income and common slips. Final fee depends on complexity.",
        startingAt: "Client to confirm",
        items: [
          { label: "Single employment", value: "TBD — pending client approval" },
          { label: "Couple / family", value: "TBD — pending client approval" },
        ],
        footnote:
          "Investment income, rentals, or foreign property may require a customized quote.",
      },
    ],
  },
  {
    id: "self-employed",
    title: "Self-Employed Tax",
    tiers: [
      {
        id: "sole-prop",
        name: "Sole Proprietor Filing",
        description: "Business income reported on T1 with applicable schedules.",
        startingAt: "Client to confirm",
        items: [
          { label: "Basic self-employment", value: "TBD — pending client approval" },
        ],
      },
    ],
  },
  {
    id: "corporate",
    title: "Corporate Tax",
    tiers: [
      {
        id: "t2",
        name: "T2 Corporate Return",
        description: "Corporate income tax preparation for active Canadian corporations.",
        startingAt: "Client to confirm",
        items: [
          { label: "Annual T2", value: "TBD — pending client approval" },
        ],
      },
    ],
  },
  {
    id: "incorporation",
    title: "Business Incorporation",
    tiers: [
      {
        id: "incorp",
        name: "Incorporation Services",
        description: "Federal and/or Ontario incorporation — government fees separate.",
        startingAt: "Client to confirm",
        items: [
          { label: "Incorporation package", value: "TBD — pending client approval" },
        ],
      },
    ],
  },
  {
    id: "bookkeeping",
    title: "Monthly Bookkeeping",
    tiers: [
      {
        id: "monthly-books",
        name: "Monthly Bookkeeping",
        description: "Recurring bookkeeping based on transaction volume.",
        startingAt: "Client to confirm",
        items: [
          { label: "Monthly retainer", value: "TBD — pending client approval" },
        ],
      },
    ],
  },
];
export type IndustryDefinition = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  /** Client must confirm industry-specific claims before marketing emphasis */
  clientVerifiedExpertise: boolean;
  intro: string;
  painPoints: string[];
  services: string[];
};

export const industries: IndustryDefinition[] = [
  {
    slug: "uber-drivers",
    title: "Uber & Rideshare Drivers",
    metaTitle: "Uber Driver Tax Accountant | 804 Tax Toronto",
    metaDescription:
      "Tax and expense guidance for Uber and rideshare drivers in Ontario. Self-employed filing with 804 Tax.",
    primaryKeyword: "Uber driver tax accountant",
    clientVerifiedExpertise: false,
    intro:
      "Rideshare income is self-employment income in Canada. Tracking expenses, mileage, and HST obligations keeps filings accurate.",
    painPoints: [
      "Mixing personal and business trips",
      "GST/HST registration thresholds",
      "Quarterly instalments",
    ],
    services: ["self-employed-tax", "gst-hst-filing", "tax-planning"],
  },
  {
    slug: "delivery-drivers",
    title: "Delivery Drivers",
    metaTitle: "Delivery Driver Taxes Ontario | 804 Tax",
    metaDescription:
      "Tax filing for courier and food delivery drivers. Expense tracking and T1 business schedules.",
    primaryKeyword: "Delivery driver tax filing",
    clientVerifiedExpertise: false,
    intro:
      "Multiple apps and cash tips can complicate record-keeping. We organize income and eligible expenses for a complete return.",
    painPoints: ["1099-style summaries vs. bank deposits", "Vehicle expenses", "HST status"],
    services: ["self-employed-tax", "accounting-bookkeeping"],
  },
  {
    slug: "small-businesses",
    title: "Small Businesses",
    metaTitle: "Small Business Accountant Toronto | 804 Tax",
    metaDescription:
      "Accounting, payroll, and corporate tax for Toronto small businesses.",
    primaryKeyword: "Small business accountant Toronto",
    clientVerifiedExpertise: true,
    intro:
      "Owner-managed businesses need books, payroll, and tax filings that work together—not scattered spreadsheets.",
    painPoints: ["Late filings", "Unclear shareholder compensation", "Cash flow surprises"],
    services: ["accounting-bookkeeping", "corporate-tax", "payroll"],
  },
  {
    slug: "independent-contractors",
    title: "Independent Contractors",
    metaTitle: "Independent Contractor Tax | 804 Tax",
    metaDescription:
      "Contractor tax services in the GTA—T1 business income, deductions, and compliance.",
    primaryKeyword: "Independent contractor tax Canada",
    clientVerifiedExpertise: true,
    intro:
      "Contractors often juggle multiple clients and variable income. We align your filing with how CRA classifies your work.",
    painPoints: ["Employee vs. contractor status", "Home office claims", "Unincorporated vs. corp"],
    services: ["self-employed-tax", "business-incorporation"],
  },
  {
    slug: "restaurants",
    title: "Restaurants & Hospitality",
    metaTitle: "Restaurant Accounting Toronto | 804 Tax",
    metaDescription:
      "Bookkeeping and tax for restaurants and hospitality operators in Ontario.",
    primaryKeyword: "Restaurant bookkeeping Toronto",
    clientVerifiedExpertise: false,
    intro:
      "High transaction volume and staff turnover make consistent bookkeeping essential for tax season.",
    painPoints: ["Tip reporting", "Inventory shrink", "Payroll complexity"],
    services: ["accounting-bookkeeping", "payroll", "gst-hst-filing"],
  },
  {
    slug: "construction",
    title: "Construction & Trades",
    metaTitle: "Construction Accounting GTA | 804 Tax",
    metaDescription:
      "Accounting and tax for contractors and trades in Toronto and the GTA.",
    primaryKeyword: "Construction contractor accounting",
    clientVerifiedExpertise: false,
    intro:
      "Job costing, subcontractors, and HST on contracts require disciplined records throughout the year.",
    painPoints: ["Holdbacks", "Tool and vehicle claims", " PST/HST on materials"],
    services: ["accounting-bookkeeping", "self-employed-tax", "gst-hst-filing"],
  },
  {
    slug: "real-estate",
    title: "Real Estate Professionals",
    metaTitle: "Realtor Tax Accountant Toronto | 804 Tax",
    metaDescription:
      "Tax and bookkeeping for real estate agents and brokers in Ontario.",
    primaryKeyword: "Real estate agent tax accountant",
    clientVerifiedExpertise: false,
    intro:
      "Commission income, brokerage fees, and marketing expenses should be documented for an accurate T1.",
    painPoints: ["HST on commissions", "Auto expenses", "Incorporation decisions"],
    services: ["self-employed-tax", "tax-planning", "business-incorporation"],
  },
  {
    slug: "ecommerce",
    title: "Retail & E-Commerce",
    metaTitle: "E-Commerce Accounting Toronto | 804 Tax",
    metaDescription:
      "Bookkeeping and tax for online and retail sellers in Canada.",
    primaryKeyword: "E-commerce bookkeeping Canada",
    clientVerifiedExpertise: false,
    intro:
      "Cross-border sales, platform payouts, and inventory make monthly bookkeeping valuable year-round.",
    painPoints: ["Sales tax remittances", "Inventory valuation", "Platform fee reconciliation"],
    services: ["accounting-bookkeeping", "gst-hst-filing", "corporate-tax"],
  },
];

export const industryBySlug = (slug: string) =>
  industries.find((i) => i.slug === slug);

export const publishedIndustries = () =>
  industries.filter((i) => i.clientVerifiedExpertise);

export const homeIndustries = industries.map((i) => ({
  slug: i.slug,
  title: i.title,
  href: `/industries/${i.slug}`,
}));
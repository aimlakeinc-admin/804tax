export type ServiceCategory = "personal" | "corporate" | "accounting" | "advisory";

export type ServiceDefinition = {
  slug: string;
  title: string;
  shortDescription: string;
  category: ServiceCategory;
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow?: string;
  highlights: string[];
  body: string[];
  faqs?: { question: string; answer: string }[];
};

const defaultBody = (name: string) => [
  `${name} is a core part of how 804 Tax supports individuals and businesses across Toronto, Scarborough, Mississauga, and the Greater Toronto Area. We focus on accurate filings, clear communication, and practical guidance you can act on.`,
  `Every engagement begins with understanding your situation—employment income, business operations, investments, or a mix. From there, we prepare documentation, answer your questions, and help you meet Canada Revenue Agency deadlines with confidence.`,
  `Book a consultation to discuss scope, timeline, and documents. We will confirm fees before work begins when complexity varies.`,
];

export const services: ServiceDefinition[] = [
  {
    slug: "personal-tax",
    title: "Personal Tax Services",
    shortDescription: "Individual tax preparation and planning in Toronto.",
    category: "personal",
    primaryKeyword: "Personal tax accountant Toronto",
    metaTitle: "Personal Tax Accountant Toronto | 804 Tax & Accounting",
    metaDescription:
      "Personal tax services in Toronto for individuals and families. T1 preparation, credits, and year-round support from 804 Tax & Accounting Inc.",
    highlights: [
      "T1 personal returns",
      "Tax credits and deductions",
      "Newcomer and non-resident situations",
      "Year-round questions",
    ],
    body: defaultBody("Personal tax preparation"),
  },
  {
    slug: "personal-tax-returns",
    title: "Personal Tax Returns",
    shortDescription: "Professional T1 filing with careful review.",
    category: "personal",
    primaryKeyword: "Tax preparation Toronto",
    metaTitle: "Tax Preparation Toronto | Personal T1 Returns | 804 Tax",
    metaDescription:
      "Income tax filing in Toronto with organized review. Personal T1 returns for employees, families, and investors.",
    highlights: ["Slip organization", "Multi-province considerations", "Direct deposit setup"],
    body: defaultBody("Personal tax return preparation"),
  },
  {
    slug: "self-employed-tax",
    title: "Self-Employed Tax",
    shortDescription: "Tax filing for freelancers, contractors, and sole proprietors.",
    category: "personal",
    primaryKeyword: "Self-employed tax accountant",
    metaTitle: "Self-Employed Tax Accountant Toronto | 804 Tax",
    metaDescription:
      "Self-employed and sole proprietor tax services in the GTA. Expense tracking, GST/HST guidance, and T1 business schedules.",
    highlights: ["Business-use-of-home", "Vehicle and mileage", "HST registration guidance"],
    body: defaultBody("Self-employed tax filing"),
  },
  {
    slug: "tax-credits",
    title: "Tax Credits",
    shortDescription: "Identify eligible federal and Ontario credits.",
    category: "personal",
    primaryKeyword: "Tax credits Canada",
    metaTitle: "Tax Credits & Deductions | 804 Tax Toronto",
    metaDescription:
      "Review of eligible tax credits and deductions for Canadian residents. Personalized review with 804 Tax.",
    highlights: ["Family credits", "Medical and tuition", "Disability and caregiver credits"],
    body: defaultBody("Tax credit review"),
  },
  {
    slug: "gst-hst-housing-rebate",
    title: "GST/HST Housing Rebate",
    shortDescription: "New housing rebate applications and documentation.",
    category: "personal",
    primaryKeyword: "GST HST new housing rebate",
    metaTitle: "GST/HST New Housing Rebate | 804 Tax",
    metaDescription:
      "Assistance with GST/HST new housing rebate eligibility and applications in Ontario.",
    highlights: ["Builder agreements", "Rebate calculations", "CRA correspondence"],
    body: defaultBody("GST/HST housing rebate support"),
  },
  {
    slug: "tax-planning",
    title: "Tax Planning",
    shortDescription: "Proactive strategies before year-end.",
    category: "personal",
    primaryKeyword: "Tax planning Toronto",
    metaTitle: "Tax Planning Services Toronto | 804 Tax",
    metaDescription:
      "Year-round tax planning for individuals and owner-managers in Toronto and the GTA.",
    highlights: ["Installments", "RRSP and TFSA timing", "Income splitting review"],
    body: defaultBody("Personal tax planning"),
  },
  {
    slug: "corporate-tax",
    title: "Corporate Tax",
    shortDescription: "Corporate income tax for Canadian corporations.",
    category: "corporate",
    primaryKeyword: "Corporate tax accountant Toronto",
    metaTitle: "Corporate Tax Accountant Toronto | 804 Tax",
    metaDescription:
      "Corporate tax filing and compliance for Ontario corporations. T2 preparation and advisory from 804 Tax.",
    highlights: ["T2 compliance", "Shareholder transactions", "Instalment planning"],
    body: defaultBody("Corporate tax compliance"),
  },
  {
    slug: "t2-corporate-tax-returns",
    title: "T2 Corporate Tax Returns",
    shortDescription: "Annual T2 preparation and review.",
    category: "corporate",
    primaryKeyword: "Corporate tax filing Mississauga",
    metaTitle: "T2 Corporate Tax Returns | 804 Tax GTA",
    metaDescription:
      "T2 corporate income tax returns prepared for active Canadian corporations in Toronto and Mississauga.",
    highlights: ["Schedule coordination", "Financial statement tie-out", "Notice review"],
    body: defaultBody("T2 corporate return preparation"),
  },
  {
    slug: "business-incorporation",
    title: "Business Incorporation",
    shortDescription: "Incorporate federally or in Ontario.",
    category: "corporate",
    primaryKeyword: "Business incorporation Ontario",
    metaTitle: "Business Incorporation Ontario | 804 Tax",
    metaDescription:
      "Federal and Ontario business incorporation services. Name searches, articles, and initial registrations.",
    highlights: ["Name reservation", "Director structure", "Initial tax accounts"],
    body: defaultBody("Business incorporation"),
  },
  {
    slug: "federal-incorporation",
    title: "Federal Incorporation",
    shortDescription: "Canada Business Corporations Act incorporations.",
    category: "corporate",
    primaryKeyword: "Federal incorporation Canada",
    metaTitle: "Federal Incorporation Services | 804 Tax",
    metaDescription:
      "Federal incorporation support for businesses operating across provinces.",
    highlights: ["NUANS / name search", "Registered office", "Corporate minute book basics"],
    body: defaultBody("Federal incorporation"),
  },
  {
    slug: "ontario-incorporation",
    title: "Ontario Incorporation",
    shortDescription: "Provincial Ontario corporations.",
    category: "corporate",
    primaryKeyword: "Ontario incorporation",
    metaTitle: "Ontario Incorporation | 804 Tax",
    metaDescription:
      "Ontario provincial incorporation for businesses headquartered in the province.",
    highlights: ["Ontario Business Registry", "Initial returns", "HST registration"],
    body: defaultBody("Ontario incorporation"),
  },
  {
    slug: "sole-proprietorship-registration",
    title: "Sole Proprietorship Registration",
    shortDescription: "Register a business name in Ontario.",
    category: "corporate",
    primaryKeyword: "Sole proprietorship registration Ontario",
    metaTitle: "Sole Proprietorship Registration | 804 Tax",
    metaDescription:
      "Business name registration support for Ontario sole proprietorships.",
    highlights: ["Master Business Licence", "HST guidance", "Record-keeping setup"],
    body: defaultBody("Sole proprietorship registration"),
  },
  {
    slug: "gst-hst-filing",
    title: "GST/HST Filing",
    shortDescription: "Registration, remittances, and reconciliations.",
    category: "corporate",
    primaryKeyword: "GST/HST filing services",
    metaTitle: "GST/HST Filing Services | 804 Tax Toronto",
    metaDescription:
      "GST/HST registration and periodic filing for Ontario businesses.",
    highlights: ["Quick method vs. regular", "Input tax credits", "Arrears resolution"],
    body: defaultBody("GST/HST compliance"),
  },
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    shortDescription: "Monthly books that stay audit-ready.",
    category: "accounting",
    primaryKeyword: "Bookkeeping services Toronto",
    metaTitle: "Bookkeeping Services Toronto | 804 Tax",
    metaDescription:
      "Small business bookkeeping and accounting in Toronto and Scarborough.",
    highlights: ["Cloud accounting", "AP and AR", "Monthly closes"],
    body: defaultBody("Bookkeeping and accounting"),
  },
  {
    slug: "payroll",
    title: "Payroll Management",
    shortDescription: "Payroll runs and remittances.",
    category: "accounting",
    primaryKeyword: "Payroll services Toronto",
    metaTitle: "Payroll Services Toronto | 804 Tax",
    metaDescription:
      "Payroll processing for Toronto small businesses—deductions, T4s, and remittances.",
    highlights: ["Source deductions", "ROE and T4", "Director payroll"],
    body: defaultBody("Payroll management"),
  },
  {
    slug: "financial-statements",
    title: "Financial Statements",
    shortDescription: "Statements for lenders and stakeholders.",
    category: "accounting",
    primaryKeyword: "Financial statements preparation",
    metaTitle: "Financial Statements | 804 Tax",
    metaDescription:
      "Compiled financial statements for small businesses and owner-managed corporations.",
    highlights: ["Balance sheet & income statement", "Lender packages", "Year-over-year trends"],
    body: defaultBody("Financial statement preparation"),
  },
  {
    slug: "bank-reconciliation",
    title: "Bank Reconciliation",
    shortDescription: "Accurate cash records every month.",
    category: "accounting",
    primaryKeyword: "Bank reconciliation services",
    metaTitle: "Bank Reconciliation | 804 Tax",
    metaDescription:
      "Monthly bank and credit card reconciliations for Ontario small businesses.",
    highlights: ["Multi-account", "Uncleared items", "Fraud detection support"],
    body: defaultBody("Bank reconciliation"),
  },
  {
    slug: "year-end-accounting",
    title: "Year-End Accounting",
    shortDescription: "Close the fiscal year with organized records.",
    category: "accounting",
    primaryKeyword: "Year-end accounting services",
    metaTitle: "Year-End Accounting | 804 Tax",
    metaDescription:
      "Year-end adjustments, accruals, and account cleanup for Canadian businesses.",
    highlights: ["Adjusting entries", "CCA review", "Tax-ready trial balance"],
    body: defaultBody("Year-end accounting"),
  },
  {
    slug: "business-advisory",
    title: "Business Advisory",
    shortDescription: "Financial clarity for growing companies.",
    category: "advisory",
    primaryKeyword: "Small business accountant Toronto",
    metaTitle: "Business Advisory & Accounting | 804 Tax",
    metaDescription:
      "Owner-managed business advisory in the GTA—cash flow, structure, and growth decisions.",
    highlights: ["Cash flow", "Entity structure", "KPI review"],
    body: defaultBody("Business advisory"),
  },
  {
    slug: "business-plans",
    title: "Business Plans",
    shortDescription: "Plans supported by realistic financials.",
    category: "advisory",
    primaryKeyword: "Business plan financial projections",
    metaTitle: "Business Plan Support | 804 Tax",
    metaDescription:
      "Business plan financial sections and projections for lenders and investors.",
    highlights: ["Revenue models", "Break-even", "Assumption documentation"],
    body: defaultBody("Business plan financials"),
  },
  {
    slug: "budgeting-forecasting",
    title: "Budgeting & Forecasting",
    shortDescription: "Rolling forecasts for owner-managers.",
    category: "advisory",
    primaryKeyword: "Small business forecasting",
    metaTitle: "Budgeting & Forecasting | 804 Tax",
    metaDescription:
      "Budgeting and cash-flow forecasting for Toronto small businesses.",
    highlights: ["Scenario planning", "Variance analysis", "Quarterly reviews"],
    body: defaultBody("Budgeting and forecasting"),
  },
  {
    slug: "cra-audit-assistance",
    title: "CRA Audit Assistance",
    shortDescription: "Structured support when CRA contacts you.",
    category: "advisory",
    primaryKeyword: "CRA audit assistance Toronto",
    metaTitle: "CRA Audit Assistance | 804 Tax",
    metaDescription:
      "Representation support and document preparation when you receive a CRA review or audit notice.",
    highlights: ["Notice interpretation", "Record gathering", "Correspondence support"],
    body: defaultBody("CRA audit assistance"),
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export const homeServiceCards = [
  "personal-tax-returns",
  "corporate-tax",
  "accounting-bookkeeping",
  "payroll",
  "business-incorporation",
  "gst-hst-filing",
  "financial-statements",
  "cra-audit-assistance",
  "business-advisory",
] as const;
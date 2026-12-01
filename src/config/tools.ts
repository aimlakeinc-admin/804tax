export type ToolDefinition = {
  slug: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  disclaimer: string;
  /** Calculator implementation key */
  calculator: string;
  relatedService?: string;
  relatedArticle?: string;
};

export const tools: ToolDefinition[] = [
  {
    slug: "income-tax-estimator",
    title: "Canadian Income Tax Estimator",
    description: "Estimate federal and Ontario tax on employment income.",
    metaTitle: "Canadian Income Tax Calculator | 804 Tax",
    metaDescription:
      "Illustrative Canadian income tax estimate for Ontario residents— not professional advice.",
    disclaimer:
      "Estimates only. Does not include all credits, surtaxes, or Quebec rules.",
    calculator: "income-tax",
    relatedService: "personal-tax-returns",
    relatedArticle: "how-to-file-personal-income-taxes-canada",
  },
  {
    slug: "ontario-take-home-pay",
    title: "Ontario Take-Home Pay Calculator",
    description: "Approximate net pay after tax and CPP/EI.",
    metaTitle: "Ontario Take-Home Pay Calculator | 804 Tax",
    metaDescription: "Rough net pay estimate for Ontario employees.",
    disclaimer: "Excludes benefits, pension, and garnishments.",
    calculator: "take-home",
    relatedService: "payroll",
    relatedArticle: "payroll-for-small-business-ontario",
  },
  {
    slug: "gst-hst-calculator",
    title: "GST/HST Calculator",
    description: "Add or remove HST from an amount using the Ontario rate.",
    metaTitle: "GST/HST Calculator Ontario | 804 Tax",
    metaDescription: "Quick HST calculation for Ontario's 13% rate.",
    disclaimer: "Use posted rates for other provinces.",
    calculator: "gst-hst",
    relatedService: "gst-hst-filing",
    relatedArticle: "how-to-file-gst-hst-return",
  },
  {
    slug: "self-employment-tax-estimator",
    title: "Self-Employment Tax Estimator",
    description: "Illustrative tax on net self-employment income.",
    metaTitle: "Self-Employment Tax Estimator | 804 Tax",
    metaDescription: "Estimate tax on sole proprietorship net income.",
    disclaimer: "Simplified model— actual liability depends on total situation.",
    calculator: "self-employment",
    relatedService: "self-employed-tax",
    relatedArticle: "tax-deductions-self-employed-canadians",
  },
  {
    slug: "corporate-income-tax-estimator",
    title: "Corporate Income Tax Estimator",
    description: "Rough federal + Ontario small business rate illustration.",
    metaTitle: "Corporate Tax Estimator Canada | 804 Tax",
    metaDescription: "Illustrative corporate tax on taxable income.",
    disclaimer: "Does not model general vs. small business rate eligibility.",
    calculator: "corporate",
    relatedService: "corporate-tax",
    relatedArticle: "how-to-file-t2-corporate-income-tax",
  },
  {
    slug: "payroll-deduction-estimator",
    title: "Payroll Deduction Estimator",
    description: "Approximate employee CPP, EI, and tax withholdings.",
    metaTitle: "Payroll Deduction Calculator | 804 Tax",
    metaDescription: "Basic payroll withholding illustration.",
    disclaimer: "Use CRA payroll tables for remittance decisions.",
    calculator: "payroll",
    relatedService: "payroll",
    relatedArticle: "how-to-file-t4-t4-summary",
  },
  {
    slug: "business-expense-calculator",
    title: "Business Expense Calculator",
    description: "Sum and categorize expenses for planning.",
    metaTitle: "Business Expense Calculator | 804 Tax",
    metaDescription: "Total annual business expenses by category.",
    disclaimer: "Deductibility depends on facts and documentation.",
    calculator: "business-expense",
    relatedService: "accounting-bookkeeping",
    relatedArticle: "small-business-bookkeeping-checklist",
  },
  {
    slug: "gig-driver-expense-estimator",
    title: "Gig Driver Expense Estimator",
    description: "Track common rideshare and delivery expenses.",
    metaTitle: "Gig Driver Expense Calculator | 804 Tax",
    metaDescription: "Expense totals for gig economy drivers.",
    disclaimer: "Allocate vehicle costs using appropriate business-use %. ",
    calculator: "gig-driver",
    relatedService: "self-employed-tax",
    relatedArticle: "tax-deductions-uber-drivers-ontario",
  },
  {
    slug: "tax-document-checklist",
    title: "Tax Document Checklist",
    description: "Interactive list for personal tax appointments.",
    metaTitle: "Tax Document Checklist | 804 Tax",
    metaDescription: "Check off documents before your tax appointment.",
    disclaimer: "Your preparer may request additional items.",
    calculator: "checklist",
    relatedService: "personal-tax-returns",
    relatedArticle: "documents-needed-file-taxes",
  },
  {
    slug: "incorporation-cost-estimator",
    title: "Incorporation Cost Estimator",
    description: "Illustrate government and professional fees.",
    metaTitle: "Incorporation Cost Estimator Ontario | 804 Tax",
    metaDescription: "Rough incorporation cost illustration.",
    disclaimer: "Government fees change— confirm before filing.",
    calculator: "incorporation",
    relatedService: "business-incorporation",
    relatedArticle: "federal-vs-ontario-incorporation",
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
export type ArticleCategory =
  | "personal"
  | "corporate"
  | "accounting"
  | "gst-hst"
  | "incorporation"
  | "deductions"
  | "credits"
  | "cra"
  | "payroll"
  | "planning";

export const categoryLabels: Record<ArticleCategory, string> = {
  personal: "Personal Taxes",
  corporate: "Corporate Taxes",
  accounting: "Small Business Accounting",
  "gst-hst": "GST/HST",
  incorporation: "Business Incorporation",
  deductions: "Tax Deductions",
  credits: "Tax Credits",
  cra: "CRA Notices",
  payroll: "Payroll",
  planning: "Financial Planning",
};

export const categoryOrder: ArticleCategory[] = [
  "personal",
  "corporate",
  "accounting",
  "gst-hst",
  "incorporation",
  "deductions",
  "credits",
  "cra",
  "payroll",
  "planning",
];

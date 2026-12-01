import type { ServiceCategory } from "./services";

export type NavChild = {
  label: string;
  href: string;
  description?: string;
  /** Groups links inside the Services mega menu */
  group?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

/** Concise header nav — detailed links live in footer and /services */
export const primaryNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { group: "Personal", label: "Personal tax", href: "/services/personal-tax" },
      { group: "Personal", label: "Tax returns", href: "/services/personal-tax-returns" },
      { group: "Personal", label: "Self-employed", href: "/services/self-employed-tax" },
      { group: "Business", label: "Corporate tax", href: "/services/corporate-tax" },
      { group: "Business", label: "Incorporation", href: "/services/business-incorporation" },
      { group: "Business", label: "GST / HST", href: "/services/gst-hst-filing" },
      { group: "Business", label: "Payroll", href: "/services/payroll" },
      { group: "Accounting", label: "Bookkeeping", href: "/services/accounting-bookkeeping" },
      {
        group: "Accounting",
        label: "Financial statements",
        href: "/services/financial-statements",
      },
      { group: "Advisory", label: "Business advisory", href: "/services/business-advisory" },
      { group: "Advisory", label: "CRA assistance", href: "/services/cra-audit-assistance" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Articles", href: "/resources" },
      { label: "Tax tools", href: "/tools" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerResourceLinks = [
  { label: "Knowledge Centre", href: "/resources" },
  { label: "How to File Personal Taxes", href: "/resources/how-to-file-personal-income-taxes-canada" },
  { label: "How to File a T2", href: "/resources/how-to-file-t2-corporate-income-tax" },
  { label: "How to File a GST/HST Return", href: "/resources/how-to-file-gst-hst-return" },
  { label: "How to File T4s", href: "/resources/how-to-file-t4-t4-summary" },
  { label: "2026 Tax Deadlines", href: "/resources/canadian-tax-deadlines-2027" },
  { label: "Tax Tools", href: "/tools" },
  { label: "FAQ", href: "/faq" },
];

export const footerServiceLinks = [
  { label: "Personal Tax Returns", href: "/services/personal-tax-returns" },
  { label: "Corporate Tax", href: "/services/corporate-tax" },
  { label: "Bookkeeping", href: "/services/accounting-bookkeeping" },
  { label: "Payroll", href: "/services/payroll" },
  { label: "Business Incorporation", href: "/services/business-incorporation" },
  { label: "CRA Audit Assistance", href: "/services/cra-audit-assistance" },
];

export const audienceSelectorOptions: {
  id: string;
  label: string;
  serviceSlugs: string[];
}[] = [
  {
    id: "individual",
    label: "I am an individual",
    serviceSlugs: ["personal-tax-returns", "tax-credits", "tax-planning"],
  },
  {
    id: "self-employed",
    label: "I am self-employed",
    serviceSlugs: ["self-employed-tax", "gst-hst-filing", "accounting-bookkeeping"],
  },
  {
    id: "small-business",
    label: "I own a small business",
    serviceSlugs: ["accounting-bookkeeping", "payroll", "gst-hst-filing"],
  },
  {
    id: "corporation",
    label: "I run a corporation",
    serviceSlugs: ["corporate-tax", "t2-corporate-tax-returns", "financial-statements"],
  },
  {
    id: "cra",
    label: "I need CRA assistance",
    serviceSlugs: ["cra-audit-assistance", "business-advisory"],
  },
];

export const categoryLabels: Record<ServiceCategory, string> = {
  personal: "Personal Taxation",
  corporate: "Corporate & Business",
  accounting: "Accounting Services",
  advisory: "Advisory",
};
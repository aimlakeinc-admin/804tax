import type { Article } from "@/config/resources";
import { categoryOrder, type ArticleCategory } from "@/config/resource-categories";

const reviewed = {
  reviewedAt: "2026-12-01",
  reviewer: "804 Tax editorial team",
} as const;

export const articles: Article[] = [
  {
    slug: "how-to-file-personal-income-taxes-canada",
    title: "How to File Personal Income Taxes in Canada",
    category: "personal",
    featured: true,
    metaDescription:
      "How to file a Canadian T1 return in Toronto: who must file, which slips to gather, NETFILE vs paper, and when to work with a tax accountant.",
    publishedAt: "2026-01-15",
    ...reviewed,
    summary:
      "Most Canadian residents file a T1 income tax and benefit return each year. Gather your slips, report worldwide income for the period you were resident, file by the deadline, and keep records. A preparer can help when your situation is more than a simple T4.",
    keyFacts: [
      "Residents generally file a T1 if they owe tax, want a refund, or need to keep benefits and credits in force.",
      "For the 2026 tax year, most people file and pay by 30 April 2027; self-employed filers often have until 15 June 2027 to file, with balances still due 30 April.",
      "Report income shown on slips (T4, T5, T3, T4A) plus other amounts such as self-employment, rental, and foreign income while resident.",
      "Confirm current rules on Canada.ca—this page is general information, not a filing for your situation.",
    ],
    sections: [
      {
        heading: "Who must file a T1",
        paragraphs: [
          "Canadian residents for tax purposes usually file a T1 when they owe tax, received a request from the Canada Revenue Agency (CRA), want to claim a refund, or need the return processed so that benefits such as the Canada Child Benefit or GST/HST credit (now administered alongside related grocery and essentials payments) can be calculated.",
          "You may also need to file if you disposed of capital property, have a balance under the Home Buyers’ Plan or Lifelong Learning Plan, or want to report RRSP, FHSA, or similar contributions. Newcomers, students, and people who left Canada part-way through the year have extra residency rules—those are covered in our newcomers guide.",
          "Non-residents file only in defined situations (for example, Canadian employment or rental income). If you are unsure whether you were resident on 31 December, get advice before you file the wrong package.",
        ],
      },
      {
        heading: "Documents to gather before you file",
        paragraphs: [
          "Employers and issuers generally send T4, T4A, T5, T3, T5008, and similar slips by the end of February. Download them from CRA My Account when they appear, and keep RRSP contribution receipts, FHSA records, medical and donation receipts, childcare receipts, tuition (T2202), and a prior-year notice of assessment.",
          "If you sold a home, investments, or crypto, keep the purchase and sale paperwork. If you ran a side business, keep a profit-and-loss summary and GST/HST workings. A complete list is in our document checklist article and the interactive tax document tool.",
        ],
      },
      {
        heading: "How Canadians actually file",
        paragraphs: [
          "Most people file electronically through certified software (NETFILE) or through a discounter or tax professional who uses EFILE. Paper returns remain accepted. Filing online is usually faster for assessments and benefit updates.",
          "Choose the provincial or territorial package for where you lived on 31 December of the tax year. Ontario residents complete the federal return plus Ontario tax. If you moved provinces during the year, residence on 31 December still drives which provincial form you use.",
        ],
      },
      {
        heading: "When a tax accountant is worth it",
        paragraphs: [
          "A simple T4-only return can be straightforward. Complexity rises quickly with self-employment (Form T2125), rental properties, multiple provinces, foreign income or property, stock options, support payments, disability amounts, or a CRA review letter.",
          "804 Tax prepares personal returns for individuals and families in Toronto, Scarborough, and the GTA. We organize slips, flag missing documents, and explain the return before it is filed. Book a consultation if you would rather not assemble the return yourself.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Personal income tax (Canada.ca)",
        href: "https://www.canada.ca/en/services/taxes/income-tax.html",
      },
      {
        label: "Due dates and payment dates",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals.html",
      },
      {
        label: "Current-year tax rates and brackets (2026)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html",
      },
    ],
    relatedServices: ["personal-tax", "personal-tax-returns", "tax-planning"],
    relatedTools: ["income-tax-estimator", "tax-document-checklist"],
    relatedArticles: [
      "canadian-tax-deadlines-2027",
      "documents-needed-file-taxes",
      "tax-preparation-newcomers-canada",
    ],
    faqs: [
      {
        question: "Do I have to file if I had no income?",
        answer:
          "You may still want or need to file so the CRA can calculate benefits and credits. Confirm your situation on Canada.ca or with a preparer.",
      },
      {
        question: "Can I file before I have every slip?",
        answer:
          "It is safer to wait for complete slips. Missing a T4 or T5 often leads to a matching review and a reassessment.",
      },
    ],
  },
  {
    slug: "canadian-tax-deadlines-2027",
    title: "Canadian Tax Deadlines for the 2026 Tax Year",
    category: "personal",
    featured: true,
    metaDescription:
      "Key 2027 deadlines for the 2026 Canadian tax year: T1 filing, balances owing, RRSP contributions, T4 slips, T2 returns, and GST/HST.",
    publishedAt: "2026-01-20",
    ...reviewed,
    summary:
      "For the 2026 tax year, most individuals file and pay by 30 April 2027. If you or your spouse carried on a business, the T1 filing date is often 15 June 2027, but any balance owing is still due 30 April 2027. Always confirm dates on Canada.ca, especially when a deadline falls on a weekend or CRA holiday.",
    keyFacts: [
      "Most individuals: file and pay by Friday, 30 April 2027.",
      "Self-employed (or spouse/common-law partner who carried on business): file by Tuesday, 15 June 2027; pay any balance by 30 April 2027.",
      "RRSP contributions that you want to deduct for 2026 are due 1 March 2027.",
      "T2 corporate returns are generally due six months after the corporation’s tax year-end.",
    ],
    sections: [
      {
        heading: "Individuals and families",
        paragraphs: [
          "The Income Tax Act sets 30 April of the following year as the ordinary T1 filing and balance-due day for individuals. For 2026 returns, that date is Friday, 30 April 2027, so it does not move for a weekend.",
          "If you or your cohabiting spouse or common-law partner carried on a business in 2026 (and the business was not primarily a tax-shelter investment), you generally have until 15 June 2027 to file. That later date does not extend the time to pay. Interest can start on unpaid balances after 30 April.",
          "Instalment-paying individuals typically remitted on 15 March, 15 June, 15 September, and 15 December. Those same quarter-days apply during 2027 for people required to pay instalments. Use CRA My Account instalment reminders rather than guessing.",
        ],
      },
      {
        heading: "RRSP, FHSA, and related plan dates",
        paragraphs: [
          "1 March 2027 is the deadline to contribute to an RRSP for amounts you want to deduct on your 2026 return, according to CRA’s RRSP dates page. FHSA contribution room and deductions follow calendar-year rules—contributions you want to deduct for 2026 generally need to be made by 31 December 2026.",
          "Home Buyers’ Plan and Lifelong Learning Plan repayment and purchase-date rules are separate. Check the CRA plan pages if you withdrew from an RRSP under those programs.",
        ],
      },
      {
        heading: "Employers, T4 slips, and payroll",
        paragraphs: [
          "Employers generally must file T4, T4A, T4A-NR, T4PS, and related information returns by the last day of February after the calendar year—so the 2026 slips are due by the end of February 2027. When that day is a Saturday, Sunday, or CRA-recognized holiday, the CRA treats the next business day as on time.",
          "Payroll remittance due dates depend on your remitter type (regular, quarterly, or accelerated), which is based on average monthly withholdings. Do not use the T1 dates for source deductions.",
        ],
      },
      {
        heading: "Corporations and GST/HST",
        paragraphs: [
          "A T2 Corporation Income Tax Return is generally due six months after the tax year-end. Balance-due days are earlier and depend on the type and size of the corporation. A 31 December year-end corporation, for example, typically files by 30 June.",
          "GST/HST due dates follow your assigned reporting period. Monthly and quarterly registrants generally file and pay one month after the period ends. Annual filers generally file and pay three months after fiscal year-end. Self-employed individuals with a 31 December year-end have a special pairing of the T1 dates: payment often 30 April and filing 15 June—confirm on the CRA GST/HST and 2027 business-deadline pages.",
        ],
      },
      {
        heading: "How we use these dates at 804 Tax",
        paragraphs: [
          "We schedule personal-tax appointments through the winter and early spring so returns can be reviewed before 30 April. Self-employed clients who need the June filing date still need complete books well before then if a balance may be owing in April.",
          "Use the income tax estimator only as a planning illustration. Deadlines and interest rules come from the CRA, not from the calculator.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Due dates and payment dates for individuals",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals.html",
      },
      {
        label: "2027 tax deadlines for businesses and self-employed individuals",
        href: "https://www.canada.ca/en/services/taxes/resources-for-small-and-medium-businesses/2026-tax-deadlines-canadian-businesses-self-employed-individuals.html",
      },
      {
        label: "Important dates for RRSPs, HBP, LLP, FHSAs",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/important-dates-rrsp-rrif-rdsp.html",
      },
    ],
    relatedServices: ["personal-tax-returns", "self-employed-tax", "t2-corporate-tax-returns"],
    relatedTools: ["income-tax-estimator", "tax-document-checklist"],
    relatedArticles: [
      "how-to-file-personal-income-taxes-canada",
      "how-to-file-t2-corporate-income-tax",
      "how-to-file-gst-hst-return",
    ],
  },
  {
    slug: "documents-needed-file-taxes",
    title: "What Documents Do You Need to File Your Taxes?",
    category: "personal",
    metaDescription:
      "A practical Canadian personal-tax document checklist for T1 appointments in Toronto—slips, receipts, and life-change notes.",
    publishedAt: "2026-02-22",
    ...reviewed,
    summary:
      "Bring government slips, investment and RRSP records, deduction and credit receipts, and last year’s notice of assessment. Tell your preparer about marriage, a new home, a new business, or a move between provinces.",
    keyFacts: [
      "Slips (T4, T4A, T5, T3, T5008, T2202) are the backbone of a T1.",
      "Keep receipts for medical, donations, childcare, moving, and support payments.",
      "Self-employed and rental clients need books, not only a bank summary.",
      "A prior-year notice of assessment confirms carry-forward amounts.",
    ],
    sections: [
      {
        heading: "Income slips and government forms",
        paragraphs: [
          "Collect every T-slip for the year: employment (T4), other income (T4A), pensions (T4A), employment insurance (T4E), investments (T5, T3), securities dispositions (T5008), and tuition (T2202). Partnerships and trusts issue their own slips.",
          "If you have a Canada Revenue Agency My Account, most slips appear there. Still keep PDFs or paper copies. Missing a slip is one of the most common reasons for a later CRA matching letter.",
        ],
      },
      {
        heading: "Deductions, credits, and life changes",
        paragraphs: [
          "RRSP and FHSA receipts, union or professional dues, tool receipts for eligible tradespeople, and working-from-home details (if you are eligible under the current year’s method) should travel with you to the appointment.",
          "Medical expenses are claimed for a 12-month period you choose that ends in the tax year, and they are reduced by a threshold based on net income—keep the receipts even if you are not sure they will clear the threshold. Donations need official receipts.",
          "Tell us if you married or separated, had a child, bought or sold a principal residence, started a business, received a CRA notice, or lived in more than one province. Those facts change schedules even when no extra slip arrives.",
        ],
      },
      {
        heading: "Business, rental, and foreign items",
        paragraphs: [
          "Sole proprietors should bring a categorized expense list, vehicle log, home-office measurements if claimed, and GST/HST filings. Landlords need rental statements per property.",
          "Foreign income and specified foreign property over the T1135 threshold have extra forms. Newcomers have a first-year T1135 exception; that does not remove the need to report foreign income while resident.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Get ready to do your taxes",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/get-ready-taxes.html",
      },
    ],
    relatedServices: ["personal-tax-returns", "self-employed-tax"],
    relatedTools: ["tax-document-checklist"],
    relatedArticles: [
      "how-to-file-personal-income-taxes-canada",
      "tax-deductions-self-employed-canadians",
      "tax-preparation-newcomers-canada",
    ],
  },
  {
    slug: "tax-preparation-newcomers-canada",
    title: "Tax Preparation for Newcomers to Canada",
    category: "personal",
    metaDescription:
      "First-year Canadian tax filing for newcomers: residency, worldwide income, benefits, and the T1135 first-year exception.",
    publishedAt: "2026-02-25",
    ...reviewed,
    summary:
      "You become a Canadian resident for tax purposes when you establish enough residential ties. From that date you generally report worldwide income. You can often apply for benefits before you file, and you still need a T1 for the arrival year by the normal deadline.",
    keyFacts: [
      "Tax residency is not the same as immigration status.",
      "File a T1 for the year you become resident—even if you arrived late in the year.",
      "Report foreign income earned after you became resident.",
      "Form T1135 is generally not required for the first year you become resident; later years use fair-market value at arrival as cost.",
    ],
    sections: [
      {
        heading: "Residency versus immigration status",
        paragraphs: [
          "The CRA looks at residential ties: a home in Canada, a spouse or dependants here, and secondary ties such as a driver’s licence, health coverage, and bank accounts. Immigration status tells you whether you may live or work here; it does not by itself set your tax obligations.",
          "For most newcomers, tax residence starts the day you begin living in Canada with those ties. From that date, Canadian residents report worldwide income. Income earned before the residency date is generally not on the Canadian T1, subject to special rules and any tax treaty.",
        ],
      },
      {
        heading: "Filing the arrival-year return",
        paragraphs: [
          "If you became resident in 2026, you file the 2026 T1 by 30 April 2027 (or 15 June 2027 if the self-employed filing rule applies). CRA’s 2026 newcomer tax tip uses the same pattern: arrival in 2026 means a 2026 return due 30 April 2027.",
          "You need a Social Insurance Number, or in some cases a temporary tax number, to file. Keep arrival records, foreign income statements for the resident period, and Canadian slips. Use the Ontario return if you lived in Ontario on 31 December.",
        ],
      },
      {
        heading: "Benefits, credits, and foreign property",
        paragraphs: [
          "Newcomers can often apply for benefit and credit payments after they arrive, before the first tax return is assessed. Filing each year keeps those payments accurate. Your spouse or common-law partner usually needs to file as well.",
          "Form T1135, Foreign Income Verification Statement, is generally not required for the tax year in which an individual first becomes resident in Canada. Starting in later years, the cost amount of specified foreign property (using fair market value at the moment you became resident) is tested against the $100,000 threshold. Foreign income is still reportable on the T1 in the first year.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Newcomers to Canada and the CRA",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html",
      },
      {
        label: "Questions and answers about Form T1135",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/questions-answers-about-form-t1135.html",
      },
    ],
    relatedServices: ["personal-tax", "tax-credits"],
    relatedTools: ["tax-document-checklist", "income-tax-estimator"],
    relatedArticles: [
      "how-to-file-personal-income-taxes-canada",
      "documents-needed-file-taxes",
      "common-tax-credits-ontario-residents",
    ],
  },
  {
    slug: "t1-vs-t2-tax-returns",
    title: "T1 vs. T2 Tax Returns",
    category: "corporate",
    metaDescription:
      "How Canadian T1 personal returns and T2 corporate returns differ for owner-managers in Ontario.",
    publishedAt: "2026-02-20",
    ...reviewed,
    summary:
      "Unincorporated business income is reported on a personal T1 (often Form T2125). A corporation files its own T2. Salary, dividends, and GST/HST sit on different returns and must be coordinated.",
    keyFacts: [
      "T1 = individual (and sole proprietorship / partnership share).",
      "T2 = corporation, due six months after year-end.",
      "Paying yourself salary creates T4 and payroll accounts; dividends come from after-tax corporate profits.",
      "Incorporating does not eliminate personal filing.",
    ],
    sections: [
      {
        heading: "What each return actually is",
        paragraphs: [
          "The T1 is the personal income tax and benefit return. Employment, pension, investment, rental, and unincorporated business income all land here. The T2 is the corporation’s return. The two are separate legal filings even when you own 100% of the company.",
          "Owner-managers often have both: a T2 for the company and a T1 that reports salary, dividends, and any other personal income. Bookkeeping that mixes personal and corporate spending makes both returns harder and can distort small-business deduction eligibility.",
        ],
      },
      {
        heading: "Deadlines and instalments",
        paragraphs: [
          "T1 dates follow the individual calendar (30 April / 15 June pattern described in our deadlines article). T2 filing is generally six months after the corporate year-end, with an earlier balance-due day.",
          "Corporations and individuals may both have instalment obligations. Do not assume that paying corporate tax covers your personal instalments, or the reverse.",
        ],
      },
      {
        heading: "Compensation choices",
        paragraphs: [
          "Salary is deductible to the corporation, requires payroll source deductions, and creates RRSP room. Dividends are paid from after-tax corporate income and are taxed to the shareholder under the dividend gross-up and credit system. Many owner-managers use a mix. The right mix depends on corporate tax rates, personal brackets, payroll costs, and cash needs—not a one-line rule of thumb.",
          "804 Tax prepares T1 and T2 returns together for GTA owner-managers so the story on both filings matches the minute book, payroll, and GST/HST.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Corporation income tax",
        href: "https://www.canada.ca/en/services/taxes/income-tax/corporation-income-tax.html",
      },
      {
        label: "Business income (T2125)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships.html",
      },
    ],
    relatedServices: ["corporate-tax", "t2-corporate-tax-returns", "personal-tax"],
    relatedTools: ["corporate-income-tax-estimator", "income-tax-estimator"],
    relatedArticles: [
      "how-to-file-t2-corporate-income-tax",
      "federal-vs-ontario-incorporation",
      "canadian-tax-deadlines-2027",
    ],
  },
  {
    slug: "how-to-file-t2-corporate-income-tax",
    title: "How to File a T2 Corporate Income Tax Return",
    category: "corporate",
    featured: true,
    metaDescription:
      "How Canadian corporations file a T2: who must file, six-month due date, electronic filing, GIFI, and Ontario owner-manager documents.",
    publishedAt: "2026-03-18",
    ...reviewed,
    summary:
      "Every Canadian corporation files a T2 for each tax year, including inactive companies. The return is generally due six months after year-end; the tax balance is due earlier. Most corporations must file electronically with CRA-certified software.",
    keyFacts: [
      "Resident corporations must file a T2 every tax year even if there is no tax payable—including inactive companies.",
      "File within six months of the tax year-end (for example, a 31 December year-end is due 30 June).",
      "The balance of tax is generally due two months after year-end, or three months for qualifying CCPCs that claimed the small-business deduction.",
      "For tax years starting after 2023, most corporations must file electronically; failing to do so can trigger a $1,000 penalty.",
    ],
    sections: [
      {
        heading: "Who must file a T2",
        paragraphs: [
          "The T2 Corporation Income Tax Return is the corporation’s annual income tax return. CRA’s T2 guide is clear: all corporations—including non-profit, tax-exempt, and inactive corporations—must file a T2 for every tax year, even if no tax is payable. The usual exceptions are tax-exempt Crown corporations, Hutterite colonies, and corporations that were registered charities throughout the year.",
          "A sole proprietorship does not file a T2. Unincorporated business income stays on the owner’s T1 (often Form T2125). Once you incorporate, the company files its own T2 and you still file a personal T1 for salary, dividends, and other personal income. That split is covered in our T1 vs T2 guide.",
          "Ontario corporations generally use the T2 as both the federal and provincial corporate return. Corporations that are resident in Quebec or Alberta also file a separate provincial return.",
        ],
      },
      {
        heading: "Filing deadline and balance-due day",
        paragraphs: [
          "File the T2 within six months after the tax year-end. If the year ends on the last day of a month, the due date is the last day of the sixth following month (31 March year-end → 30 September). If the year-end is not a month-end, use the same calendar day six months later (23 September → 23 March). When that date falls on a Saturday, Sunday, or CRA-recognized holiday, the next business day is treated as on time.",
          "Paying is a different date. Most corporations must pay any remaining tax two months after year-end. A Canadian-controlled private corporation (CCPC) may have three months if it was a CCPC throughout the year, claimed the small-business deduction for the current or previous year, and meets the prior-year taxable-income test (including associated corporations). A 31 December year-end CCPC that qualifies therefore often pays by 31 March and still files by 30 June.",
          "To receive a refund, the return generally must be filed no later than three years after the end of the tax year. Late-filed T2s can attract a failure-to-file penalty even when no tax is owing.",
        ],
      },
      {
        heading: "How corporations actually file",
        paragraphs: [
          "For tax years starting after 2023, corporations must file the T2 electronically except for insurance corporations, non-resident corporations, corporations reporting in functional currency, and corporations exempt from tax under section 149 of the Income Tax Act. CRA can assess a $1,000 penalty when electronic filing is required and not used.",
          "Use CRA-certified software and transmit through Corporation Internet Filing, My Business Account, or Represent a Client. A web access code is typical for a single company; tax professionals use an EFILE number. Supporting financials go on the General Index of Financial Information (GIFI). If someone else transmits the return, keep Form T183 CORP for that tax year—do not send it unless CRA asks.",
          "Paper T2 barcode printouts are still paper returns. If you are required to file electronically, mailing a barcode return does not avoid the electronic-filing penalty.",
        ],
      },
      {
        heading: "Documents to gather for a T2",
        paragraphs: [
          "Start from a closed year-end file: trial balance, bank and loan statements, capital-asset additions and disposals, inventory if relevant, and the prior-year T2 with the notice of assessment. Owner-managers should also bring shareholder loan activity, payroll T4 totals if salaries were paid, GST/HST filings for the year, and minute-book items such as dividends or director changes.",
          "The T2 is only as good as the books. Mixing personal spending with the corporate account, missing HST, or an unreconciled bank account will delay the return and can distort small-business deduction eligibility.",
          "804 Tax prepares T2s for Ontario corporations in Toronto, Mississauga, Scarborough, and the GTA. We tie the financial statements to the return, review instalments, and coordinate the owner’s T1 so salary and dividends match what the company reported.",
        ],
      },
    ],
    craLinks: [
      {
        label: "When to file your corporation income tax return",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-income-tax-return/when-file-your-corporation-income-tax-return.html",
      },
      {
        label: "Completing your T2 return (including mandatory e-file)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-income-tax-return/completing-your-corporation-income-tax-t2-return.html",
      },
      {
        label: "Balance-due day",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-payments/paying-your-balance-corporation-tax/balance-day.html",
      },
      {
        label: "T2 Corporation – Income Tax Guide",
        href: "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-before-you-start.html",
      },
    ],
    relatedServices: ["t2-corporate-tax-returns", "corporate-tax", "year-end-accounting"],
    relatedTools: ["corporate-income-tax-estimator", "tax-document-checklist"],
    relatedArticles: [
      "t1-vs-t2-tax-returns",
      "how-to-file-gst-hst-return",
      "how-to-file-t4-t4-summary",
    ],
    faqs: [
      {
        question: "Do I file a T2 if the company had no sales?",
        answer:
          "Yes. Inactive and nil-activity corporations still file a T2 for each tax year unless a listed exception applies.",
      },
      {
        question: "Can I wait until the six-month filing date to pay?",
        answer:
          "No. Interest can start after the balance-due day, which is usually two or three months after year-end—before the T2 is due.",
      },
    ],
  },
  {
    slug: "small-business-bookkeeping-checklist",
    title: "Small Business Bookkeeping Checklist",
    category: "accounting",
    metaDescription:
      "A monthly bookkeeping checklist for Ontario small businesses—bank recs, HST, payroll, and year-end readiness.",
    publishedAt: "2026-02-18",
    ...reviewed,
    summary:
      "Reconcile accounts every month, categorize transactions, record HST collected and paid, and keep source documents. Clean books shorten tax season and reduce CRA questions.",
    keyFacts: [
      "Separate business and personal bank accounts.",
      "Reconcile bank, credit card, and loan accounts monthly.",
      "Track GST/HST on the same cadence as your filing period.",
      "Back up the accounting file after each close.",
    ],
    sections: [
      {
        heading: "Weekly and monthly habits",
        paragraphs: [
          "Capture receipts as they happen—photo and code is enough if the image is readable. Once a week, clear the uncleared bank feed. Once a month, reconcile every cash account to the statement, review accounts receivable and payable, and record payroll journal entries from your payroll report.",
          "Code owner drawings or shareholder loan activity explicitly. Leaving owner spending in “meals” or “office” is how personal expenses contaminate a T2 or T2125.",
        ],
      },
      {
        heading: "GST/HST and payroll inside the books",
        paragraphs: [
          "HST collected on sales and HST paid on eligible inputs should live in dedicated liability and ITC accounts, not as revenue or expense. When you file, the return should be reconcilable to those accounts.",
          "Payroll source deductions are a trust amount. Remit on the CRA schedule for your remitter type and record the payment against the liability, not as a random expense.",
        ],
      },
      {
        heading: "Before year-end",
        paragraphs: [
          "Inventory counts, unpaid invoices, prepaid expenses, and capital additions all need attention before the accountant starts the T2 or T1 business schedules. Send loan statements, lease agreements, and new equipment invoices with the year-end package.",
          "804 Tax provides monthly or quarterly bookkeeping for GTA businesses that want this checklist done for them, then a clean year-end file.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Keeping records",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records.html",
      },
    ],
    relatedServices: ["accounting-bookkeeping", "year-end-accounting", "gst-hst-filing"],
    relatedTools: ["business-expense-calculator"],
    relatedArticles: [
      "common-accounting-mistakes-small-business",
      "how-to-register-gst-hst",
      "payroll-for-small-business-ontario",
    ],
  },
  {
    slug: "common-accounting-mistakes-small-business",
    title: "Common Accounting Mistakes Made by Small Businesses",
    category: "accounting",
    metaDescription:
      "Bookkeeping errors that create tax-season stress for Toronto small businesses—and how to prevent them.",
    publishedAt: "2026-03-01",
    ...reviewed,
    summary:
      "Mixing personal and business accounts, skipping reconciliations, and ignoring HST or payroll liabilities are the mistakes we see most. They are preventable with a monthly close.",
    keyFacts: [
      "Personal spending in the operating account distorts profit and GST/HST.",
      "Unreconciled accounts hide missing income and duplicate expenses.",
      "HST and payroll are not “extra cash” sitting in the bank.",
      "A year-end dump of receipts costs more than monthly bookkeeping.",
    ],
    sections: [
      {
        heading: "The mistakes that surface at tax time",
        paragraphs: [
          "Using one bank account for household and business spending forces the accountant to guess. CRA expects a reasonable trail. Shareholder loan or owner drawings accounts exist so you can take money out without calling it an expense.",
          "Uncategorized transactions, missing invoices for large deposits, and vehicle claims without a mileage log are frequent review triggers. Platform economy income (rideshare, delivery, freelance marketplaces) is increasingly matched from third-party reports—omitting it is a poor strategy.",
        ],
      },
      {
        heading: "How to prevent them",
        paragraphs: [
          "Open dedicated accounts, reconcile monthly, and have a professional review at least quarterly if you are not doing the books in-house. Record HST and payroll as liabilities the day they arise.",
          "If books are already behind, a catch-up engagement is cheaper than an incorrect T2. We would rather reconstruct a year than file numbers we cannot support.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Keeping records",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records.html",
      },
    ],
    relatedServices: ["accounting-bookkeeping", "cra-audit-assistance"],
    relatedTools: ["business-expense-calculator"],
    relatedArticles: [
      "small-business-bookkeeping-checklist",
      "what-to-do-cra-notice",
      "tax-deductions-self-employed-canadians",
    ],
  },
  {
    slug: "how-to-register-gst-hst",
    title: "How to Register for GST/HST",
    category: "gst-hst",
    featured: true,
    metaDescription:
      "When Canadian businesses must register for GST/HST, the $30,000 small-supplier threshold, and the special rule for taxi and rideshare drivers.",
    publishedAt: "2026-02-10",
    ...reviewed,
    summary:
      "Most businesses must register for GST/HST once taxable revenues exceed the small-supplier threshold of $30,000. Self-employed taxi and commercial rideshare drivers must register from the first fare, even below that threshold. Ontario HST is 13%.",
    keyFacts: [
      "Small-supplier limit is $30,000 of taxable supplies over four calendar quarters (or in a single quarter).",
      "You may register voluntarily earlier to claim input tax credits.",
      "Taxi and commercial ride-sharing drivers must register regardless of the $30,000 test.",
      "Ontario’s HST rate is 13% on taxable supplies.",
    ],
    sections: [
      {
        heading: "The small-supplier rule",
        paragraphs: [
          "CRA’s GST/HST registration page sets a $30,000 threshold for most businesses. If you do not exceed $30,000 over four consecutive calendar quarters, you are generally a small supplier and are not required to register. You may still register voluntarily if you make taxable supplies in Canada.",
          "If you exceed $30,000 in a single calendar quarter, you must register and charge tax on the supply that put you over. If you exceed $30,000 over four quarters but not in one quarter, you generally cease to be a small supplier at the end of the month following that quarter. Effective dates matter for the first return—read the CRA table before you pick a registration date.",
        ],
      },
      {
        heading: "Taxi and rideshare operators",
        paragraphs: [
          "Self-employed taxi drivers and commercial ride-sharing drivers must register for GST/HST even if they are small suppliers. The effective date is generally the day you start supplying taxable passenger transportation. CRA’s rideshare registration page requires a business number and a GST/HST account, with an effective date matching the first fare.",
          "If you also have other taxable sales, the mandatory taxi/rideshare registration does not automatically apply to those other activities while you remain under $30,000 combined—unless you ask for it to apply or you later exceed the threshold. Combined taxable sales over $30,000 generally mean you charge tax on all taxable supplies.",
        ],
      },
      {
        heading: "After you register",
        paragraphs: [
          "Charge HST on taxable sales in Ontario at 13%, claim input tax credits on eligible business inputs, and file on the assigned monthly, quarterly, or annual schedule. Keep the working papers that support each line of the return.",
          "804 Tax handles GST/HST registration support and ongoing filings for GTA businesses and gig drivers. Use the HST calculator only to illustrate tax on a price—not to decide whether you must register.",
        ],
      },
    ],
    craLinks: [
      {
        label: "When to register for and start charging the GST/HST",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html",
      },
      {
        label: "Register as a rideshare driver or taxi operator",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/register-rideshare-taxi.html",
      },
      {
        label: "Register for GST/HST",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/register.html",
      },
    ],
    relatedServices: ["gst-hst-filing", "self-employed-tax"],
    relatedTools: ["gst-hst-calculator", "gig-driver-expense-estimator"],
    relatedArticles: [
      "how-to-file-gst-hst-return",
      "tax-deductions-uber-drivers-ontario",
      "small-business-bookkeeping-checklist",
    ],
    faqs: [
      {
        question: "Does the $30,000 threshold include GST/HST?",
        answer:
          "The small-supplier calculation is based on taxable supplies (generally excluding the tax itself). Confirm the exact inclusions for your activity on the CRA registration page.",
      },
    ],
  },
  {
    slug: "how-to-file-gst-hst-return",
    title: "How to File a GST/HST Return",
    category: "gst-hst",
    metaDescription:
      "How Ontario GST/HST registrants file a return: reporting periods, HST collected versus input tax credits, net tax, and CRA filing methods.",
    publishedAt: "2026-03-20",
    ...reviewed,
    summary:
      "GST/HST registrants file a return for every reporting period—even a nil period. Report HST collected from customers, claim eligible HST paid on business inputs as input tax credits, and remit or recover the difference (net tax) by the due date for your assigned period.",
    keyFacts: [
      "File a return for every reporting period, including periods with no sales and final returns when you close the account.",
      "Monthly and quarterly filers generally file and pay one month after the period ends.",
      "Most annual filers file and pay three months after fiscal year-end; some December 31 sole proprietors pay 30 April and file 15 June.",
      "Ontario HST is 13%. Eligible tax paid on commercial inputs is claimed as input tax credits (ITCs), usually on line 106.",
    ],
    sections: [
      {
        heading: "What the return reports",
        paragraphs: [
          "A GST/HST return reports tax you collected or were required to collect on taxable supplies, and the GST/HST you paid or that became payable on purchases used in your commercial activities. The difference is net tax: a balance you remit, or a refund/credit you recover.",
          "Most registrants complete what CRA still calls Form GST34 (or GST62), even though the filing is usually electronic and you do not download a paper form. On electronic returns, line 103 is GST/HST collected or collectible, line 106 is eligible input tax credits, and line 109 is net tax. Lines 105 and 108 are calculated for you.",
          "You may claim ITCs only to the extent purchases are for commercial activities. Personal expenses, exempt activities, and many mixed-use items need an allocation. Quick-method filers do not claim ITCs on most operating expenses; they may still claim ITCs on certain capital purchases such as vehicles and equipment.",
        ],
      },
      {
        heading: "Reporting periods and due dates",
        paragraphs: [
          "CRA assigns a monthly, quarterly, or annual reporting period based on taxable supplies, and you can often elect a more frequent period in My Business Account. Due dates appear on your GST/HST account.",
          "Monthly and quarterly registrants generally file and pay one month after the period ends (a quarter ending 31 March is due 30 April). Most annual filers file and pay three months after fiscal year-end. A corporation with a 31 December year-end that files annually is typically due 31 March for both the return and the payment.",
          "A sole proprietor with a 31 December year-end who had business income for the year often pays by 30 April and files by 15 June. If those three tests are not all met, the ordinary three-month rule applies. Listed financial institutions have a separate six-month rule. When a due date falls on a weekend or CRA holiday, the next business day is treated as on time.",
        ],
      },
      {
        heading: "How to file",
        paragraphs: [
          "Most registrants file in My Business Account or through an authorized representative (Represent a Client). Sign in, open the GST/HST (RT) account, choose File a return, enter the amounts, certify, and submit. CRA issues a six-digit confirmation number—keep it. You can file a nil return in the same flow when every field is zero.",
          "Have your business number, the period start and end dates, sales figures, HST collected, and a working paper for ITCs before you start. An idle session will time out; unfinished entries are not saved. If you owe net tax, pay by the due date. Direct deposit speeds refunds.",
          "Registration and filing are different jobs. If you are not yet a registrant, start with our GST/HST registration article. Once you have an RT account, this return is the ongoing compliance piece.",
        ],
      },
      {
        heading: "Books that support the return",
        paragraphs: [
          "The return should reconcile to your sales and ITC accounts—not to a bank-balance guess. Keep invoices that show the tax paid, and keep a trail for exempt or zero-rated sales. Most registrants must claim missed ITCs by the due date of the return for the last reporting period that ends within four years after the period when the ITC first became available (a shorter two-year limit applies to some larger filers and listed financial institutions).",
          "804 Tax prepares GST/HST returns for GTA businesses and gig operators, including rideshare drivers who must register from the first fare. Bring period sales summaries, expense invoices with tax, and prior returns if you are catching up.",
        ],
      },
    ],
    craLinks: [
      {
        label: "GST/HST reporting requirements and deadlines",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/file-gst-hst-return/reporting-requirements-deadlines.html",
      },
      {
        label: "File a GST/HST return in your CRA account",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/file-gst-hst-return/how-file/in-your-cra-account.html",
      },
      {
        label: "Instructions for preparing a GST/HST return",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/instructions-preparing-return.html",
      },
      {
        label: "Input tax credits",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/input-tax-credit.html",
      },
    ],
    relatedServices: ["gst-hst-filing", "self-employed-tax", "accounting-bookkeeping"],
    relatedTools: ["gst-hst-calculator", "business-expense-calculator"],
    relatedArticles: [
      "how-to-register-gst-hst",
      "small-business-bookkeeping-checklist",
      "how-to-file-t2-corporate-income-tax",
    ],
    faqs: [
      {
        question: "Do I file if I collected no HST this period?",
        answer:
          "Yes. Registrants file for every reporting period, including nil returns and a final return when the GST/HST account is closed.",
      },
      {
        question: "Is HST on my expenses the same as an income-tax deduction?",
        answer:
          "No. Eligible GST/HST paid is recovered as an input tax credit on the GST/HST return. The expense itself (usually net of recoverable HST) is a separate income-tax issue on the T1 or T2.",
      },
    ],
  },
  {
    slug: "federal-vs-ontario-incorporation",
    title: "Federal vs. Ontario Business Incorporation",
    category: "incorporation",
    metaDescription:
      "Compare federal CBCA and Ontario BCA incorporation for GTA businesses—name protection, extra-provincial registration, and filings.",
    publishedAt: "2026-02-12",
    ...reviewed,
    summary:
      "Federal corporations can operate nationwide once extra-provincial registrations are in place. Ontario corporations suit businesses that mainly operate in the province. Both need annual filings, a minute book, and tax accounts.",
    keyFacts: [
      "Federal (CBCA) and Ontario (BCA) are different statutes and registries.",
      "A federal name has broader Canada-wide name protection; you still extra-provincially register where you carry on business.",
      "Incorporation does not replace GST/HST, payroll, or T2 obligations.",
      "Choose jurisdiction for operations and compliance cost, not as a tax-rate shortcut.",
    ],
    sections: [
      {
        heading: "How to choose a jurisdiction",
        paragraphs: [
          "If you will operate mainly in Ontario and want a simpler provincial footprint, an Ontario corporation is often enough. If you want a Canada-wide name and expect to expand, federal incorporation plus extra-provincial registration in Ontario (and other provinces where you carry on business) is the usual path.",
          "Named corporations need a NUANS (or Ontario) name search. Numbered corporations skip the branded-name step. Directors, registered office, and share structure belong in the articles and should match how you actually intend to own and finance the company.",
        ],
      },
      {
        heading: "After the articles are filed",
        paragraphs: [
          "Get a business number, open corporate income tax, GST/HST, and payroll accounts as needed, adopt by-laws, issue shares, and keep a minute book. Ontario and federal corporations have annual return obligations with their corporate registries in addition to the T2.",
          "Tax rates depend on the corporation’s activities and provincial allocation, not on whether the charter is federal or Ontario. Incorporation is a legal structure decision first. Speak with us before you file if you are currently a sole proprietor—there are often GST/HST, asset-transfer, and shareholder-loan issues to plan.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Corporations (Canada.ca)",
        href: "https://www.canada.ca/en/services/taxes/income-tax/corporation-income-tax.html",
      },
    ],
    relatedServices: [
      "business-incorporation",
      "federal-incorporation",
      "ontario-incorporation",
    ],
    relatedTools: ["incorporation-cost-estimator", "corporate-income-tax-estimator"],
    relatedArticles: [
      "t1-vs-t2-tax-returns",
      "how-to-register-gst-hst",
      "year-round-tax-planning-canada",
    ],
  },
  {
    slug: "tax-deductions-uber-drivers-ontario",
    title: "Tax Deductions for Uber Drivers in Ontario",
    category: "deductions",
    featured: true,
    metaDescription:
      "Rideshare tax deductions in Ontario: vehicle expenses, GST/HST registration, logbooks, and T1 reporting for Uber and similar drivers.",
    publishedAt: "2026-02-01",
    ...reviewed,
    summary:
      "Rideshare income is self-employment income. You may deduct reasonable business expenses, including a business-use share of vehicle costs, if you keep records. Commercial rideshare drivers must register for GST/HST from the first fare.",
    keyFacts: [
      "Report platform income on Form T2125, not as a simple T4 job.",
      "GST/HST registration is mandatory for commercial rideshare, even under $30,000.",
      "Vehicle expenses need a contemporaneous kilometre log.",
      "Platform fees, phones, and supplies may be deductible to the extent they are for the business.",
    ],
    sections: [
      {
        heading: "How the income is taxed",
        paragraphs: [
          "Amounts an app pays you are generally business income. Some platforms issue T4A or other slips; you still need to report the full business income, which may be higher than one slip. Expenses offset net income; they do not create a “refund guarantee.”",
          "Because you are typically a sole proprietor, the net profit (or loss) flows to your T1. You may also owe CPP on self-employment and HST on fares.",
        ],
      },
      {
        heading: "Vehicle and other expenses",
        paragraphs: [
          "Fuel, maintenance, insurance, lease or interest, licence, and CCA (depreciation) on a vehicle are allocated using business kilometres over total kilometres. A logbook kept during the year is what CRA expects—not a reconstruction in April.",
          "Phone and data, car washes, parking while working, and platform commissions are common categories. Meals are limited; clothing is rarely deductible. Home workspace, if eligible, follows the same reasonable-basis rules as other sole proprietors.",
          "Do not deduct the entire car because you also drive it on weekends. Personal use is not a business expense.",
        ],
      },
      {
        heading: "HST and records",
        paragraphs: [
          "Charge, collect, and remit HST on commercial fares as a registrant. Keep the annual summaries from the platform, but reconcile them to deposits. Our GST/HST article explains the rideshare registration rule in more detail.",
          "804 Tax prepares returns for Uber and delivery drivers in the GTA. Bring the year-end platform statements, a mileage log, and HST filings to the appointment.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Sharing economy and commercial ridesharing",
        href: "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/sharing-economy.html",
      },
      {
        label: "Motor vehicle expenses",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-expenses/motor-vehicle-expenses.html",
      },
    ],
    relatedServices: ["self-employed-tax", "gst-hst-filing"],
    relatedTools: ["gig-driver-expense-estimator", "self-employment-tax-estimator"],
    relatedArticles: [
      "how-to-register-gst-hst",
      "tax-deductions-self-employed-canadians",
      "documents-needed-file-taxes",
    ],
  },
  {
    slug: "tax-deductions-self-employed-canadians",
    title: "Tax Deductions for Self-Employed Canadians",
    category: "deductions",
    metaDescription:
      "T2125 deductions for Canadian sole proprietors: home office, vehicle, supplies, and what CRA expects you to document.",
    publishedAt: "2026-02-05",
    ...reviewed,
    summary:
      "Self-employment income is reported on Form T2125. Deductions must be reasonable, incurred to earn business income, and supported by records. Personal expenses stay personal.",
    keyFacts: [
      "Use T2125 for unincorporated business income.",
      "Home office and vehicle claims need a reasonable allocation method.",
      "Capital purchases are often CCA, not a 100% write-off in year one.",
      "Keep invoices, not only bank totals.",
    ],
    sections: [
      {
        heading: "What you can usually claim",
        paragraphs: [
          "Advertising, office supplies, professional fees, insurance, rent, utilities allocated to a workspace, wages (if you have employees), and motor vehicle expenses are typical T2125 categories. Meals and entertainment are generally limited to 50% unless a specific exception applies.",
          "The business-use-of-home amount usually cannot create or increase a business loss; unused amounts may carry forward. Confirm the current-year CRA worksheet rather than copying a blog formula.",
        ],
      },
      {
        heading: "What gets people into trouble",
        paragraphs: [
          "Claiming 100% of a phone, internet, or car without an allocation, deducting clothing, or treating groceries as office supplies will not survive a review. Capital items (computers, furniture, equipment) generally go on CCA schedules.",
          "If you are also a GST/HST registrant, expense categories should be consistent with input tax credits. Mixed-use purchases need a documented business percentage.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Business expenses",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-expenses.html",
      },
    ],
    relatedServices: ["self-employed-tax", "accounting-bookkeeping"],
    relatedTools: ["self-employment-tax-estimator", "business-expense-calculator"],
    relatedArticles: [
      "tax-deductions-uber-drivers-ontario",
      "small-business-bookkeeping-checklist",
      "how-to-register-gst-hst",
    ],
  },
  {
    slug: "what-to-do-cra-notice",
    title: "What to Do When You Receive a CRA Notice",
    category: "cra",
    metaDescription:
      "First steps after a CRA letter, review, or proposed reassessment—deadlines, documents, and when to get help in Toronto.",
    publishedAt: "2026-02-14",
    ...reviewed,
    summary:
      "Read the notice, note every deadline, gather the documents CRA asked for, and respond in writing. Ignoring a letter does not make the review go away and can limit objection rights.",
    keyFacts: [
      "Match the letter to your tax year and account (T1, T2, GST/HST, payroll).",
      "Calendar the response date immediately.",
      "Send copies, keep originals, and keep proof of delivery.",
      "A proposed reassessment is easier to address before it becomes an assessment.",
    ],
    sections: [
      {
        heading: "Identify what you received",
        paragraphs: [
          "Notices of assessment, information requests, matching reviews, GST/HST audits, and collections letters are different processes. The header, reference number, and tax year tell you which one you are in. My Account messages should be treated with the same urgency as paper mail.",
          "Scams exist. CRA will not demand payment by gift card or crypto. If a call feels wrong, hang up and use the phone number on a notice you already have or the published CRA numbers.",
        ],
      },
      {
        heading: "Respond on time",
        paragraphs: [
          "If CRA asked for receipts, a logbook, or an explanation, provide a complete, organized package before the date on the letter. If you need more time, ask before the deadline. Silence often leads to an assessment based on the information CRA has—which may be only the third-party slip.",
          "After an assessment you disagree with, objection deadlines are strict. Do not wait until collections calls begin.",
        ],
      },
      {
        heading: "When to bring in a representative",
        paragraphs: [
          "Authorize a representative in My Account if you want 804 Tax to speak with CRA. We help GTA clients with document requests, GST/HST reviews, and coordinating T1/T2 responses so the facts stay consistent.",
          "Do not send SIN images, full tax returns, or banking passwords through a public contact form. Use a consultation to scope the notice, then exchange documents through an agreed secure channel.",
        ],
      },
    ],
    craLinks: [
      {
        label: "If you disagree with your assessment or ruling",
        href: "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection.html",
      },
      {
        label: "CRA scams and fraud",
        href: "https://www.canada.ca/en/revenue-agency/corporate/scams-fraud.html",
      },
    ],
    relatedServices: ["cra-audit-assistance", "personal-tax", "gst-hst-filing"],
    relatedTools: ["tax-document-checklist"],
    relatedArticles: [
      "common-accounting-mistakes-small-business",
      "how-to-file-personal-income-taxes-canada",
    ],
  },
  {
    slug: "common-tax-credits-ontario-residents",
    title: "Common Tax Credits for Ontario Residents",
    category: "credits",
    metaDescription:
      "Federal and Ontario tax credits commonly claimed on a T1—basic personal amount, tuition, medical, disability, and family credits.",
    publishedAt: "2026-03-05",
    ...reviewed,
    summary:
      "Credits reduce tax, and some are refundable. Ontario residents claim federal amounts plus Ontario credits. Eligibility is specific—use CRA guides rather than assuming a credit applies.",
    keyFacts: [
      "The 2026 federal basic personal amount ranges from $14,829 to $16,452 depending on income; Ontario’s basic personal amount is $12,989.",
      "Tuition, medical, disability, caregiver, and charitable credits each have their own forms and receipts.",
      "Refundable credits (including many benefit payments) can be paid even when no tax is owing, if you file.",
      "Credits are not the same as deductions.",
    ],
    sections: [
      {
        heading: "Non-refundable amounts you will see on most returns",
        paragraphs: [
          "The basic personal amount, Canada employment amount, and CPP/EI amounts appear on nearly every employment return. For 2026, CRA payroll tables list a maximum federal basic personal amount of $16,452 and a minimum of $14,829; Ontario’s basic personal amount is $12,989. Exact credits on a T1 still depend on the return, not only on a TD1.",
          "Tuition (Schedule 11), medical expenses, donations, and the disability amount require supporting documents. Transfer rules let unused tuition or disability amounts move to a supporting person in defined cases.",
        ],
      },
      {
        heading: "Ontario and refundable credits",
        paragraphs: [
          "Ontario tax credits and benefit programs change with provincial budgets. File a return that includes the Ontario forms so the province can calculate what you are eligible for. Do not copy last year’s credit names without checking the current package.",
          "Many income-tested payments require both spouses to file. A missed return can interrupt Canada Child Benefit or GST/HST credit payments even when no tax is due.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Current year tax rates and income brackets (2026)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html",
      },
      {
        label: "Deduction, credit, and expense amounts",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses.html",
      },
    ],
    relatedServices: ["tax-credits", "personal-tax-returns"],
    relatedTools: ["income-tax-estimator"],
    relatedArticles: [
      "how-to-file-personal-income-taxes-canada",
      "tax-preparation-newcomers-canada",
      "year-round-tax-planning-canada",
    ],
  },
  {
    slug: "payroll-for-small-business-ontario",
    title: "Payroll for Small Businesses in Ontario",
    category: "payroll",
    metaDescription:
      "Ontario payroll basics: source deductions, 2026 CPP and EI maximums, remitter types, and T4 filing.",
    publishedAt: "2026-03-08",
    ...reviewed,
    summary:
      "If you have employees in Ontario, you must deduct income tax, CPP, and EI, remit on the CRA schedule for your remitter type, and file T4s by the end of February. 2026 CPP maximum pensionable earnings are $74,600; EI maximum insurable earnings are $68,900 (outside Quebec).",
    keyFacts: [
      "Open a payroll (RP) account before the first payday.",
      "2026 employee CPP rate is 5.95% on contributory earnings up to a YMPE of $74,600, plus CPP2 at 4% between $74,600 and $85,000.",
      "2026 EI employee rate outside Quebec is 1.63% up to $68,900 insurable earnings.",
      "T4 information returns are generally due the last day of February.",
    ],
    sections: [
      {
        heading: "Set up and remitter type",
        paragraphs: [
          "Register a payroll program account, collect completed TD1 and TD1ON forms, and decide pay frequency before the first run. Your remitter type (quarterly, regular, or accelerated) is based on average monthly withholding amounts. Remit both the employee deductions and the employer CPP and EI portions.",
          "Directors can be personally liable for unremitted source deductions. Treat the withheld amounts as trust funds, not working capital.",
        ],
      },
      {
        heading: "2026 CPP, CPP2, and EI figures",
        paragraphs: [
          "CRA’s 2026 CPP table: year’s maximum pensionable earnings $74,600, basic exemption $3,500, employee/employer rate 5.95%, maximum employee contribution $4,230.45. CPP2 applies at 4% on earnings above $74,600 up to the additional maximum of $85,000 (maximum employee CPP2 $416).",
          "EI for 2026 (Canada except Quebec): maximum insurable earnings $68,900, employee rate 1.63%, maximum employee premium $1,123.07. Employer EI is generally 1.4 times the employee premium unless a reduced rate applies.",
          "These figures are for illustration and payroll planning. Always use CRA’s payroll deductions tables or a certified payroll product for live pay runs.",
        ],
      },
      {
        heading: "Year-end T4s and records",
        paragraphs: [
          "File T4s and the T4 Summary by the last day of February and distribute slips to employees. Keep payroll registers, TD1s, and remittance proofs with your other records.",
          "804 Tax runs or reviews payroll for GTA small businesses that want T4s, remittances, and the general ledger to agree.",
        ],
      },
    ],
    craLinks: [
      {
        label: "CPP contribution rates, maximums and exemptions",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html",
      },
      {
        label: "EI premium rates and maximums",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html",
      },
      {
        label: "Second additional CPP (CPP2)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html",
      },
    ],
    relatedServices: ["payroll", "accounting-bookkeeping"],
    relatedTools: ["payroll-deduction-estimator", "ontario-take-home-pay"],
    relatedArticles: [
      "how-to-file-t4-t4-summary",
      "canadian-tax-deadlines-2027",
      "small-business-bookkeeping-checklist",
    ],
  },
  {
    slug: "how-to-file-t4-t4-summary",
    title: "How to File T4s and a T4 Summary",
    category: "payroll",
    metaDescription:
      "How Ontario employers file T4 slips and the T4 Summary: last-day-of-February deadline, CPP, EI, income tax, and electronic filing rules.",
    publishedAt: "2026-03-22",
    ...reviewed,
    summary:
      "If you paid employees, you report salaries, CPP, EI, and income tax withheld on T4 slips and a T4 Summary. File the information return and give employees their slips by the last day of February after the calendar year. The Summary totals must match the slips.",
    keyFacts: [
      "T4 information returns are due the last day of February after the calendar year (the next business day if that date is a weekend or CRA holiday).",
      "For 2026 slips, that due date is Monday, 1 March 2027.",
      "The T4 Summary is the total of all T4 slips for that payroll (RP) account—employment income, CPP, EI, and tax deducted.",
      "If you file more than five information returns of the same type for the year, you must file electronically.",
    ],
    sections: [
      {
        heading: "What T4s and the T4 Summary are",
        paragraphs: [
          "A T4 Statement of Remuneration Paid reports one employee’s employment income and the CPP contributions, EI premiums, and income tax you deducted, plus related boxes such as pensionable and insurable earnings. You prepare a T4 for each employee who received employment income in the calendar year.",
          "The T4 Summary is not a second tax return in the T1/T2 sense. It is the information-return total for that payroll account: the sum of the slips. CRA will not process a Summary sent without the slips—the return is treated as not received. If you have more than one RP account, file a separate T4 return for each.",
          "This filing is the year-end companion to source deductions you already remitted during the year. It does not replace remitting CPP, EI, and tax on your remitter schedule. Our payroll basics article covers 2026 rates, remitter types, and setup.",
        ],
      },
      {
        heading: "Deadline and distributing slips",
        paragraphs: [
          "File the T4 return (slips plus Summary) by the last day of February after the calendar year the slips cover. Give employees their T4s by the same date. When that day is a Saturday, Sunday, or CRA-recognized holiday, the next business day is on time. 28 February 2027 is a Sunday, so 2026 T4s are due Monday, 1 March 2027.",
          "The due date does not move because an employee left mid-year. If the business stops operating, file within 30 days of that date. If a partner or sole proprietor dies, the window is generally 90 days.",
          "CRA may charge $25 per day for each T4 not given to an employee, with a $100 minimum and a $2,500 maximum per failure to distribute.",
        ],
      },
      {
        heading: "How to file",
        paragraphs: [
          "File electronically through Web Forms (up to 100 slips), Internet file transfer of an XML file from payroll software, My Business Account, or Represent a Client. Web Forms calculates Summary totals for you. If you file electronically, do not mail paper copies of the slips or Summary.",
          "From 1 January 2024, if you have more than five information returns of the same type for a calendar year, electronic filing is required. Paper is still allowed for one to five T4 slips, but CRA encourages electronic filing even then.",
          "After you submit, keep the confirmation, a copy of each slip, the Summary, payroll registers, TD1/TD1ON forms, and remittance proofs with your records. Amended, additional, or cancelled slips can be filed later—do not leave a known error uncorrected.",
        ],
      },
      {
        heading: "What must match before you transmit",
        paragraphs: [
          "Box totals on the slips must equal the Summary. Pensionable earnings, insurable earnings, CPP, CPP2, EI, and tax deducted should also reconcile to what you remitted through the year. Gaps often mean a missed pay run, a contractor who should have been an employee, or a director who was paid without payroll.",
          "Contractors generally receive a T4A, not a T4, when an information slip is required. Misclassifying employment as self-employment is a frequent CRA review issue. If you are unsure, get advice before you file the wrong slip type.",
          "804 Tax prepares T4s and T4 Summaries for GTA employers and ties them to the general ledger, source-deduction remittances, and—where the employer is a corporation—the T2. Book a consultation if you need year-end payroll filed with the books, not as a separate spreadsheet.",
        ],
      },
    ],
    craLinks: [
      {
        label: "When to file information returns (T4)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/file-information-returns-slip-summaries/when-to-file.html",
      },
      {
        label: "How to file information returns",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/file-information-returns-slip-summaries/how-to-file.html",
      },
      {
        label: "Employers’ Guide – Filing the T4 Slip and Summary (RC4120)",
        href: "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4120/employers-guide-filing-t4-slip-summary.html",
      },
    ],
    relatedServices: ["payroll", "accounting-bookkeeping", "t2-corporate-tax-returns"],
    relatedTools: ["payroll-deduction-estimator", "ontario-take-home-pay"],
    relatedArticles: [
      "payroll-for-small-business-ontario",
      "how-to-file-t2-corporate-income-tax",
      "canadian-tax-deadlines-2027",
    ],
    faqs: [
      {
        question: "Do I file T4s if I am the only employee of my corporation?",
        answer:
          "If the corporation paid you employment income, it generally issues you a T4 and files a T4 Summary for that payroll account. Dividends are not reported on a T4.",
      },
      {
        question: "Is the T4 Summary the same as remitting payroll deductions?",
        answer:
          "No. Remittances happen on your remitter schedule during the year. The T4/T4 Summary reports the calendar-year totals to CRA and to each employee.",
      },
    ],
  },
  {
    slug: "year-round-tax-planning-canada",
    title: "Year-Round Tax Planning for Individuals and Owner-Managers",
    category: "planning",
    metaDescription:
      "Practical Canadian tax planning through the year: RRSP and FHSA room, instalments, salary versus dividends, and year-end checklists.",
    publishedAt: "2026-03-12",
    ...reviewed,
    summary:
      "Tax planning is a calendar, not an April project. Contribution room, instalments, salary and dividend mix, and capital purchases work best when you review them before year-end.",
    keyFacts: [
      "RRSP room and instalments are easier to use when you forecast income mid-year.",
      "Owner-managers should revisit salary versus dividends before the corporate year-end.",
      "2026 federal brackets start at 14% on the first $58,523 of taxable income; Ontario’s first bracket is 5.05% up to $53,891.",
      "Estimators on this site are illustrations, not a filing position.",
    ],
    sections: [
      {
        heading: "A simple planning calendar",
        paragraphs: [
          "Winter: file the prior year, confirm carry-forwards, and set instalments. Spring: update books after T4s arrive. Summer: check RRSP/FHSA room and whether a corporation should pay a bonus or dividend. Fall: harvest capital losses if appropriate, buy needed equipment, and lock mileage logs.",
          "Missing the 1 March RRSP deadline for a year cannot be fixed in April except by waiting for the next contribution year. FHSA contributions for a tax year generally must be made by 31 December of that year.",
        ],
      },
      {
        heading: "Brackets as a planning backdrop",
        paragraphs: [
          "CRA’s 2026 federal rates: 14% to $58,523; 20.5% to $117,045; 26% to $181,440; 29% to $258,482; 33% above that. Ontario: 5.05% to $53,891; 9.15% to $107,785; 11.16% to $150,000; 12.16% to $220,000; 13.16% above. Brackets are progressive—only the income inside each band is taxed at that rate.",
          "Use them to discuss whether a bonus, RRSP deduction, or donation makes sense. Do not make investment decisions from the website estimator alone.",
        ],
      },
      {
        heading: "Working with 804 Tax",
        paragraphs: [
          "Planning conversations are most useful when your bookkeeping is current. Bring a recent profit-and-loss, payroll summary, and personal Notice of Assessment. We will tell you what can be done this year versus what has to wait.",
        ],
      },
    ],
    craLinks: [
      {
        label: "Current year tax rates and income brackets (2026)",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html",
      },
      {
        label: "Line 20800 – RRSP deduction",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20800-rrsp-deduction.html",
      },
    ],
    relatedServices: ["tax-planning", "business-advisory", "personal-tax"],
    relatedTools: ["income-tax-estimator", "corporate-income-tax-estimator"],
    relatedArticles: [
      "canadian-tax-deadlines-2027",
      "t1-vs-t2-tax-returns",
      "common-tax-credits-ontario-residents",
    ],
  },
];

export const articleBySlug = (slug: string) =>
  articles.find((article) => article.slug === slug);

export const featuredArticles = articles.filter((article) => article.featured);

export function articlesByCategory(category?: ArticleCategory) {
  const list = category
    ? articles.filter((article) => article.category === category)
    : articles;
  return categoryOrder
    .map((key) => ({
      category: key,
      articles: list.filter((article) => article.category === key),
    }))
    .filter((group) => group.articles.length > 0);
}

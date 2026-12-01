/**
 * Illustrative 2026 federal + Ontario rates for estimator tools only.
 * Source: CRA current-year brackets, CPP/EI payroll tables (reviewed 2026-12-01).
 * Update annually from official government sources.
 */

/** Federal basic personal amount — maximum 2026 (CRA T4032). */
export const BASIC_PERSONAL_AMOUNT = 16452;

export const FEDERAL_BRACKETS = [
  { upTo: 58523, rate: 0.14 },
  { upTo: 117045, rate: 0.205 },
  { upTo: 181440, rate: 0.26 },
  { upTo: 258482, rate: 0.29 },
  { upTo: Infinity, rate: 0.33 },
];

export const ONTARIO_BRACKETS = [
  { upTo: 53891, rate: 0.0505 },
  { upTo: 107785, rate: 0.0915 },
  { upTo: 150000, rate: 0.1116 },
  { upTo: 220000, rate: 0.1216 },
  { upTo: Infinity, rate: 0.1316 },
];

export function taxOnBrackets(income: number, brackets: { upTo: number; rate: number }[]) {
  let tax = 0;
  let previous = 0;
  for (const bracket of brackets) {
    const taxableInBracket = Math.min(income, bracket.upTo) - previous;
    if (taxableInBracket > 0) {
      tax += taxableInBracket * bracket.rate;
    }
    previous = bracket.upTo;
    if (income <= bracket.upTo) break;
  }
  return tax;
}

export function estimateIncomeTax(taxableIncome: number) {
  const federal = Math.max(
    0,
    taxOnBrackets(taxableIncome, FEDERAL_BRACKETS) -
      BASIC_PERSONAL_AMOUNT * FEDERAL_BRACKETS[0].rate,
  );
  const ontario = taxOnBrackets(taxableIncome, ONTARIO_BRACKETS);
  return { federal, ontario, total: federal + ontario };
}

/** Year's Maximum Pensionable Earnings (YMPE) 2026. */
export const CPP_MAX_PENSIONABLE = 74600;
export const CPP_RATE = 0.0595;
export const CPP_BASIC_EXEMPTION = 3500;
/** Year's Additional Maximum Pensionable Earnings (YAMPE) 2026. */
export const CPP2_YAMPE = 85000;
export const CPP2_RATE = 0.04;

export function estimateCpp(gross: number) {
  const pensionable = Math.max(
    0,
    Math.min(gross, CPP_MAX_PENSIONABLE) - CPP_BASIC_EXEMPTION,
  );
  const cpp2 = Math.max(0, Math.min(gross, CPP2_YAMPE) - CPP_MAX_PENSIONABLE) * CPP2_RATE;
  return pensionable * CPP_RATE + cpp2;
}

export const EI_RATE = 0.0163;
export const EI_MAX_INSURABLE = 68900;

export function estimateEi(gross: number) {
  return Math.min(gross, EI_MAX_INSURABLE) * EI_RATE;
}

export const HST_ONTARIO = 0.13;

/** Combined federal + Ontario small-business rate illustration (not eligibility-tested). */
export const ILLUSTRATIVE_SBD_RATE = 0.122;

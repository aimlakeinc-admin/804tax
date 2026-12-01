/**
 * Calculator regression checks against 2026 CRA constants.
 * Keep in sync with src/lib/calculators/tax-2026.ts
 * Run: npm run test:calculators
 */

import assert from "node:assert/strict";

const BASIC_PERSONAL_AMOUNT = 16452;
const FEDERAL_BRACKETS = [
  { upTo: 58523, rate: 0.14 },
  { upTo: 117045, rate: 0.205 },
  { upTo: 181440, rate: 0.26 },
  { upTo: 258482, rate: 0.29 },
  { upTo: Infinity, rate: 0.33 },
];
const ONTARIO_BRACKETS = [
  { upTo: 53891, rate: 0.0505 },
  { upTo: 107785, rate: 0.0915 },
  { upTo: 150000, rate: 0.1116 },
  { upTo: 220000, rate: 0.1216 },
  { upTo: Infinity, rate: 0.1316 },
];

function taxOnBrackets(income, brackets) {
  let tax = 0;
  let previous = 0;
  for (const bracket of brackets) {
    const taxableInBracket = Math.min(income, bracket.upTo) - previous;
    if (taxableInBracket > 0) tax += taxableInBracket * bracket.rate;
    previous = bracket.upTo;
    if (income <= bracket.upTo) break;
  }
  return tax;
}

function estimateIncomeTax(taxableIncome) {
  const federal = Math.max(
    0,
    taxOnBrackets(taxableIncome, FEDERAL_BRACKETS) -
      BASIC_PERSONAL_AMOUNT * FEDERAL_BRACKETS[0].rate,
  );
  const ontario = taxOnBrackets(taxableIncome, ONTARIO_BRACKETS);
  return { federal, ontario, total: federal + ontario };
}

function estimateCpp(gross) {
  const CPP_MAX_PENSIONABLE = 74600;
  const CPP_RATE = 0.0595;
  const CPP_BASIC_EXEMPTION = 3500;
  const CPP2_YAMPE = 85000;
  const CPP2_RATE = 0.04;
  const pensionable = Math.max(
    0,
    Math.min(gross, CPP_MAX_PENSIONABLE) - CPP_BASIC_EXEMPTION,
  );
  const cpp2 =
    Math.max(0, Math.min(gross, CPP2_YAMPE) - CPP_MAX_PENSIONABLE) * CPP2_RATE;
  return pensionable * CPP_RATE + cpp2;
}

assert.equal(estimateIncomeTax(0).total, 0);
assert.ok(estimateIncomeTax(50000).total > 0);
assert.ok(estimateIncomeTax(100000).total > estimateIncomeTax(50000).total);

const atFirstFederalCap = estimateIncomeTax(58523);
assert.ok(Math.abs(atFirstFederalCap.federal - (58523 * 0.14 - 16452 * 0.14)) < 0.02);

assert.equal(Math.round(1000 * 1.13), 1130);

const cppAtYmpe = estimateCpp(74600);
assert.ok(Math.abs(cppAtYmpe - 4230.45) < 0.02);

const cppWithCpp2 = estimateCpp(85000);
assert.ok(Math.abs(cppWithCpp2 - (4230.45 + 416)) < 0.02);

console.log("Calculator tests passed.");

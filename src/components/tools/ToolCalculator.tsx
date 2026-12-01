"use client";

import { useMemo, useState } from "react";
import type { ToolDefinition } from "@/config/tools";
import {
  estimateCpp,
  estimateEi,
  estimateIncomeTax,
  HST_ONTARIO,
  ILLUSTRATIVE_SBD_RATE,
} from "@/lib/calculators/tax-2026";
import { Button } from "@/components/ui/Button";

const checklistItems = [
  "Government tax slips (T4, T5, T3, T5008)",
  "RRSP contribution receipts",
  "Medical and donation receipts",
  "Tuition (T2202)",
  "Rental property summary",
  "Prior-year notice of assessment",
  "Identification",
];

export function ToolCalculator({ tool }: { tool: ToolDefinition }) {
  switch (tool.calculator) {
    case "income-tax":
      return <IncomeTaxCalculator />;
    case "take-home":
      return <TakeHomeCalculator />;
    case "gst-hst":
      return <GstCalculator />;
    case "self-employment":
      return <SelfEmploymentCalculator />;
    case "corporate":
      return <CorporateCalculator />;
    case "payroll":
      return <PayrollCalculator />;
    case "business-expense":
      return <ExpenseCalculator />;
    case "gig-driver":
      return <GigExpenseCalculator />;
    case "checklist":
      return <ChecklistTool />;
    case "incorporation":
      return <IncorporationEstimator />;
    default:
      return null;
  }
}

function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/40 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}

function IncomeTaxCalculator() {
  const [income, setIncome] = useState(75000);
  const result = useMemo(() => estimateIncomeTax(Math.max(0, income)), [income]);

  return (
    <CalculatorShell title="Employment income (Ontario)">
      <LabelInput label="Taxable income ($)" value={income} onChange={setIncome} />
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <ResultCard label="Federal (est.)" value={formatMoney(result.federal)} />
        <ResultCard label="Ontario (est.)" value={formatMoney(result.ontario)} />
        <ResultCard label="Total (est.)" value={formatMoney(result.total)} />
      </div>
    </CalculatorShell>
  );
}

function TakeHomeCalculator() {
  const [gross, setGross] = useState(65000);
  const net = useMemo(() => {
    const cpp = estimateCpp(gross);
    const ei = estimateEi(gross);
    const taxable = gross - cpp - ei;
    const tax = estimateIncomeTax(taxable).total;
    return gross - cpp - ei - tax;
  }, [gross]);

  return (
    <CalculatorShell title="Annual net pay illustration">
      <LabelInput label="Gross salary ($)" value={gross} onChange={setGross} />
      <ResultCard label="Estimated net" value={formatMoney(net)} />
    </CalculatorShell>
  );
}

function GstCalculator() {
  const [amount, setAmount] = useState(1000);
  const [mode, setMode] = useState<"add" | "remove">("add");
  const result = useMemo(() => {
    if (mode === "add") return amount * (1 + HST_ONTARIO);
    return amount / (1 + HST_ONTARIO);
  }, [amount, mode]);

  return (
    <CalculatorShell title="Ontario HST (13%)">
      <LabelInput label="Amount ($)" value={amount} onChange={setAmount} />
      <div className="flex gap-2">
        <button
          type="button"
          className={mode === "add" ? activePill : pill}
          onClick={() => setMode("add")}
        >
          Add HST
        </button>
        <button
          type="button"
          className={mode === "remove" ? activePill : pill}
          onClick={() => setMode("remove")}
        >
          Remove HST
        </button>
      </div>
      <ResultCard label="Result" value={formatMoney(result)} />
    </CalculatorShell>
  );
}

function SelfEmploymentCalculator() {
  const [net, setNet] = useState(50000);
  const tax = useMemo(() => estimateIncomeTax(net).total, [net]);
  return (
    <CalculatorShell title="Net business income">
      <LabelInput label="Net self-employment income ($)" value={net} onChange={setNet} />
      <ResultCard label="Estimated income tax" value={formatMoney(tax)} />
    </CalculatorShell>
  );
}

function CorporateCalculator() {
  const [income, setIncome] = useState(120000);
  const tax = useMemo(() => income * ILLUSTRATIVE_SBD_RATE, [income]);
  return (
    <CalculatorShell title="Illustrative combined rate (~12.2%)">
      <LabelInput label="Taxable income ($)" value={income} onChange={setIncome} />
      <ResultCard label="Estimated tax" value={formatMoney(tax)} />
    </CalculatorShell>
  );
}

function PayrollCalculator() {
  const [gross, setGross] = useState(55000);
  const { cpp, ei, tax } = useMemo(() => {
    const cpp = estimateCpp(gross);
    const ei = estimateEi(gross);
    const tax = estimateIncomeTax(gross - cpp - ei).total * 0.85;
    return { cpp, ei, tax };
  }, [gross]);

  return (
    <CalculatorShell title="Employee withholdings (rough)">
      <LabelInput label="Gross pay ($)" value={gross} onChange={setGross} />
      <div className="grid gap-3 sm:grid-cols-3">
        <ResultCard label="CPP" value={formatMoney(cpp)} />
        <ResultCard label="EI" value={formatMoney(ei)} />
        <ResultCard label="Income tax (est.)" value={formatMoney(tax)} />
      </div>
    </CalculatorShell>
  );
}

function ExpenseCalculator() {
  const [entries, setEntries] = useState([
    { label: "Office", value: 2400 },
    { label: "Travel", value: 1200 },
  ]);
  const total = entries.reduce((sum, e) => sum + e.value, 0);

  return (
    <CalculatorShell title="Annual expenses by category">
      {entries.map((entry, index) => (
        <div key={entry.label} className="grid gap-2 sm:grid-cols-2">
          <input
            className={input}
            value={entry.label}
            onChange={(e) => {
              const next = [...entries];
              next[index] = { ...entry, label: e.target.value };
              setEntries(next);
            }}
          />
          <input
            className={input}
            type="number"
            value={entry.value}
            onChange={(e) => {
              const next = [...entries];
              next[index] = { ...entry, value: Number(e.target.value) };
              setEntries(next);
            }}
          />
        </div>
      ))}
      <Button type="button" variant="outline" onClick={() => setEntries([...entries, { label: "New", value: 0 }])}>
        Add category
      </Button>
      <ResultCard label="Total" value={formatMoney(total)} />
    </CalculatorShell>
  );
}

function GigExpenseCalculator() {
  const [fuel, setFuel] = useState(3200);
  const [fees, setFees] = useState(1800);
  const [phone, setPhone] = useState(600);
  const total = fuel + fees + phone;

  return (
    <CalculatorShell title="Typical gig driver expenses">
      <LabelInput label="Fuel & maintenance ($)" value={fuel} onChange={setFuel} />
      <LabelInput label="Platform & merchant fees ($)" value={fees} onChange={setFees} />
      <LabelInput label="Phone & supplies ($)" value={phone} onChange={setPhone} />
      <ResultCard label="Subtotal tracked" value={formatMoney(total)} />
      <p className="text-xs text-muted">
        Allocate vehicle costs using your business-use percentage. This total is
        not automatically deductible.
      </p>
    </CalculatorShell>
  );
}

function ChecklistTool() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  return (
    <CalculatorShell title="Personal tax appointment">
      <ul className="space-y-2">
        {checklistItems.map((item) => (
          <li key={item}>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={Boolean(checked[item])}
                onChange={(e) =>
                  setChecked((prev) => ({ ...prev, [item]: e.target.checked }))
                }
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </CalculatorShell>
  );
}

function IncorporationEstimator() {
  const [federal, setFederal] = useState(true);
  const [provincial, setProvincial] = useState(true);
  const [professional, setProfessional] = useState(1500);
  const government =
    (federal ? 200 : 0) + (provincial ? 300 : 0);
  return (
    <CalculatorShell title="Illustrative fees">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={federal} onChange={(e) => setFederal(e.target.checked)} />
        Federal filing fees (illustrative)
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={provincial} onChange={(e) => setProvincial(e.target.checked)} />
        Ontario fees (illustrative)
      </label>
      <LabelInput label="Professional fees ($)" value={professional} onChange={setProfessional} />
      <ResultCard label="Estimated total" value={formatMoney(government + professional)} />
    </CalculatorShell>
  );
}

function CalculatorShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-border bg-white p-6">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      {children}
      <Button href="/book-consultation" className="mt-4">
        Discuss with a professional
      </Button>
    </div>
  );
}

function LabelInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input
        type="number"
        className={`${input} mt-1`}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

const input =
  "w-full rounded-md border border-border px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20";
const pill =
  "rounded-full border border-border px-3 py-1 text-xs font-medium";
const activePill = `${pill} border-primary bg-primary text-white`;

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(value);
}
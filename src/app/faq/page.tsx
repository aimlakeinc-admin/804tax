import { FaqAccordion } from "@/components/home/FaqAccordion";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { FaqPageJsonLd } from "@/lib/seo/json-ld";

const faqs = [
  {
    question: "When is the Canadian personal tax deadline?",
    answer:
      "For most individuals, the filing deadline is April 30 following the tax year. Self-employed individuals and their spouses may have a June 15 filing date, but balances owing are typically still due April 30. Confirm on Canada.ca each year.",
  },
  {
    question: "Do you work with small corporations?",
    answer:
      "Yes. We prepare T2 returns and support related bookkeeping, payroll, and year-end accounting for owner-managed corporations.",
  },
  {
    question: "Can you represent me with CRA?",
    answer:
      "We can help interpret notices, organize records, and prepare responses. Representation scope depends on the type of review and your authorization.",
  },
  {
    question: "What software do you use for bookkeeping?",
    answer:
      "We work with common cloud accounting platforms. Your bookkeeper will confirm compatible options during onboarding.",
  },
  {
    question: "Is virtual service available?",
    answer:
      "Yes. Many clients share documents securely and meet by phone or video throughout the year.",
  },
];

export const metadata = buildMetadata({
  title: "FAQ | 804 Tax & Accounting Toronto",
  description: "Frequently asked questions about tax and accounting services at 804 Tax.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <FaqPageJsonLd faqs={faqs} />
      <PageShell
        eyebrow="FAQ"
        title="Frequently asked questions"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      >
        <FaqAccordion items={faqs} />
      </PageShell>
    </>
  );
}
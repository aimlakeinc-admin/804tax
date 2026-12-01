import { PageShell } from "@/components/layout/PageShell";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Book a Consultation | 804 Tax & Accounting",
  description:
    "Request a tax or accounting consultation with 804 Tax in Toronto or by virtual appointment.",
  path: "/book-consultation",
});

export default function BookConsultationPage() {
  return (
    <PageShell
      eyebrow="Consultation"
      title="Book a consultation"
      description="Share your service needs and preferred timing. We do not collect SINs or tax returns through this form."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Book consultation", href: "/book-consultation" },
      ]}
    >
      <div className="mx-auto max-w-xl">
        <ConsultationForm />
      </div>
    </PageShell>
  );
}
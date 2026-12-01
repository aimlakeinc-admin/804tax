import { business } from "@/config/business";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy | 804 Tax & Accounting",
  description: "How 804 Tax & Accounting Inc. collects and uses personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      description="Last updated: 2026-12-01. Draft for legal review."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Privacy", href: "/privacy-policy" },
      ]}
    >
      <div className="prose-limit space-y-4 text-sm">
        <p>
          {business.legalName} (&quot;we&quot;, &quot;us&quot;) collects personal information you
          provide through consultation forms, email, and phone to respond to your
          requests and deliver services.
        </p>
        <p>
          We do not request Social Insurance Numbers, full tax returns, or
          government-issued identification through standard website forms. Secure
          document exchange should use approved channels discussed during onboarding.
        </p>
        <p>
          Information may be stored in Canada and used only for purposes you
          expect—scheduling, service delivery, billing, and regulatory obligations.
          Retention periods depend on engagement type and applicable law.
        </p>
        <p>
          Analytics tools may be enabled with privacy-conscious configuration. Contact{" "}
          <a href={`mailto:${business.email}`} className="text-primary">
            {business.email}
          </a>{" "}
          to exercise access or correction rights subject to applicable Canadian privacy
          legislation.
        </p>
        <p className="text-xs text-muted">
          This draft requires review by qualified legal counsel before claiming PIPEDA
          or provincial compliance.
        </p>
      </div>
    </PageShell>
  );
}
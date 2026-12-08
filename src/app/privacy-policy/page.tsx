import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy placeholder for Shree Ganga Helping Hands Foundation.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        code="GOVERNANCE // PRIVACY POLICY"
        title="Privacy Policy (Placeholder)"
        subtitle="Replace this structured placeholder with Shree Ganga Helping Hands Foundation's reviewed privacy and data protection policy."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10 type-body text-base text-ink/80">
          <div className="space-y-3 border-b border-ink/12 pb-8">
            <h2 className="type-sub-heading text-2xl text-ink">
              1. Information Collected
            </h2>
            <p>
              [Placeholder: Detail what personal information is collected through volunteer, partnership, contact, or donation forms—such as name, email address, phone number, and city.]
            </p>
          </div>
          <div className="space-y-3 border-b border-ink/12 pb-8">
            <h2 className="type-sub-heading text-2xl text-ink">
              2. Consent & Photographic Ethics
            </h2>
            <p>
              [Placeholder: Affirm SGHHF&apos;s commitment to informed consent for any community stories, portraits, or documentary media published on this website.]
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="type-sub-heading text-2xl text-ink">
              3. Data Retention & Contact
            </h2>
            <p>
              [Placeholder: Specify data retention periods, third-party payment processor notices, and the grievance officer / contact email for deletion requests.]
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

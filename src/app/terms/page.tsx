import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use placeholder for Shree Ganga Helping Hands Foundation.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        code="GOVERNANCE // TERMS OF USE"
        title="Terms of Use (Placeholder)"
        subtitle="Replace this structured placeholder with Shree Ganga Helping Hands Foundation's legal terms of website use."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10 type-body text-base text-ink/80">
          <div className="space-y-3 border-b border-ink/12 pb-8">
            <h2 className="type-sub-heading text-2xl text-ink">
              1. Purpose of This Website
            </h2>
            <p>
              [Placeholder: Clarify that this website serves as an informational publication, archive, and participation portal for Shree Ganga Helping Hands Foundation.]
            </p>
          </div>
          <div className="space-y-3 border-b border-ink/12 pb-8">
            <h2 className="type-sub-heading text-2xl text-ink">
              2. Intellectual Property & Documentary Media
            </h2>
            <p>
              [Placeholder: Define usage permissions for editorial essays, photographs, and documentary films hosted on this site.]
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="type-sub-heading text-2xl text-ink">
              3. Jurisdiction & Updates
            </h2>
            <p>
              [Placeholder: Specify governing law in India and trustee contact information for formal notices.]
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

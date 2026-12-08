import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { IntakeForm } from "@/components/forms/IntakeForm";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Shree Ganga Helping Hands Foundation for civic, institutional, and CSR community collaborations.",
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        code="GET INVOLVED // PARTNERSHIPS"
        title="Shared stewardship across institutions."
        subtitle="We welcome grounded dialogue with community collectives, schools, civic organisations, and CSR teams."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Partnerships" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="type-meta text-river">
              COLLABORATION MODELS (PLACEHOLDER)
            </p>
            <h2 className="type-sub-heading text-3xl text-ink">
              How partners work with us.
            </h2>
            <div className="divide-y divide-ink/12 border-y border-ink/12 text-sm sm:text-base text-ink/75">
              <p className="py-5">
                [Placeholder 01: Programme Co-Funding & CSR Alignment — Replace with verified eligibility, 80G/12A/CSR-1 registration details once confirmed.]
              </p>
              <p className="py-5">
                [Placeholder 02: Grassroots Knowledge & Venue Partnerships — Collaborating with local schools, libraries, panchayats, and neighbourhood spaces.]
              </p>
              <p className="py-5">
                [Placeholder 03: Documentary & Field Research — Partnering with independent filmmakers, universities, and archivists.]
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <IntakeForm kind="partnership" />
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { IntakeForm } from "@/components/forms/IntakeForm";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Apply to volunteer with Shree Ganga Helping Hands Foundation across field drives and community documentation.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHeader
        code="GET INVOLVED // VOLUNTEER"
        title="Show up with consistency and care."
        subtitle="Volunteering with SGHHF is rooted in humility, listening, and steady participation. Use the intake form below to register interest."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Volunteer" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="type-meta text-ochre">
              VOLUNTEER GUIDELINES (EDITABLE)
            </p>
            <h2 className="type-sub-heading text-3xl text-ink">
              What volunteering involves.
            </h2>
            <ul className="divide-y divide-ink/12 border-y border-ink/12 text-sm sm:text-base text-ink/75">
              <li className="py-5">
                <strong className="font-mono text-xs uppercase tracking-[0.14em] text-ink block mb-1.5">
                  01. Orientation & Listening
                </strong>
                [Placeholder: All new volunteers attend a brief orientation on community dignity and field protocols.]
              </li>
              <li className="py-5">
                <strong className="font-mono text-xs uppercase tracking-[0.14em] text-ink block mb-1.5">
                  02. Ethical Documentation
                </strong>
                [Placeholder: No photography or recording without explicit participant consent.]
              </li>
              <li className="py-5">
                <strong className="font-mono text-xs uppercase tracking-[0.14em] text-ink block mb-1.5">
                  03. Consistent Cadence
                </strong>
                [Placeholder: Commitment expectations by project or seasonal campaign.]
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <IntakeForm kind="volunteer" />
          </div>
        </div>
      </section>
    </>
  );
}

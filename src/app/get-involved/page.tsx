import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { IntakeForm } from "@/components/forms/IntakeForm";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, partner, or participate in community initiatives with Shree Ganga Helping Hands Foundation.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        code="PARTICIPATE // GET INVOLVED"
        title="Be part of something that matters."
        subtitle="Collective care becomes resilient when ordinary citizens, professionals, and civic institutions step forward together."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Get Involved" }]}
      />

      {/* Participation Pathways (Brand River Slate Contrast) */}
      <section className="bg-river-deep text-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid md:grid-cols-3 border-t border-paper/15 divide-y md:divide-y-0 md:divide-x divide-paper/15">
          <div className="py-8 md:py-10 md:pr-8 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#E59D5C] block">
                01
              </span>
              <h2 className="type-sub-heading text-2xl text-paper">
                Volunteer in Field & Archive
              </h2>
              <p className="type-body text-sm text-paper/75">
                [Placeholder: Contribute weekly field hours, local coordination, documentary photography, or translation support.]
              </p>
            </div>
            <Link
              href="/volunteer"
              className="type-btn inline-flex items-center gap-2 text-paper hover:text-[#E59D5C] transition-colors"
            >
              Volunteer Page <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="py-8 md:py-10 md:px-8 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#E59D5C] block">
                02
              </span>
              <h2 className="type-sub-heading text-2xl text-paper">
                Institutional Partnerships
              </h2>
              <p className="type-body text-sm text-paper/75">
                [Placeholder: Collaborate as a civic collective, educational campus, or CSR partner on sustained projects.]
              </p>
            </div>
            <Link
              href="/partnerships"
              className="type-btn inline-flex items-center gap-2 text-paper hover:text-[#E59D5C] transition-colors"
            >
              Partnership Enquiry <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="py-8 md:py-10 md:pl-8 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#E59D5C] block">
                03
              </span>
              <h2 className="type-sub-heading text-2xl text-paper">
                Direct Support & Stewardship
              </h2>
              <p className="type-body text-sm text-paper/75">
                [Placeholder: Sustain ongoing drives through verified PNB banking and transparent public stewardship.]
              </p>
            </div>
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-2 text-[#E59D5C] hover:text-paper transition-colors"
            >
              Donate & Bank Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dual Forms Section */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-2">
          <IntakeForm kind="volunteer" />
          <IntakeForm kind="partnership" />
        </div>
      </section>
    </>
  );
}

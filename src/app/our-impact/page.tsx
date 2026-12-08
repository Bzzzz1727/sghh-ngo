import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { impactData, supportContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Impact accountability ledger and verified statistics framework for Shree Ganga Helping Hands Foundation.",
};

export default function OurImpactPage() {
  return (
    <>
      <PageHeader
        code="ACCOUNTABILITY // OUR IMPACT"
        title="Measured by real lives, not claims."
        subtitle="SGHHF commits to publishing only audited and field-verified figures. The metrics below remain unpopulated until verified foundation records are confirmed."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Impact" }]}
      />

      {/* Primary Metrics Ledger */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="border-l-2 border-earth pl-5 py-1 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-earth">
              {impactData.verificationNotice}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
            {impactData.metrics.map((metric) => (
              <div
                key={metric.id}
                className="border-r border-b border-ink/15 p-8 flex flex-col justify-between gap-10"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink/50">
                    {metric.index}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-river">
                    {metric.statusTag}
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="type-stat text-5xl sm:text-6xl text-earth">
                    {metric.valuePlaceholder}
                  </p>
                  <h2 className="type-sub-heading text-xl text-ink">
                    {metric.category}
                  </h2>
                  <p className="type-body text-sm text-ink/75">
                    {metric.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification & Stewardship Methodology (Brand Section) */}
      <section className="bg-river-deep text-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="type-meta text-[#E59D5C]">
              VERIFICATION METHODOLOGY
            </p>
            <h2 className="type-section-heading text-paper">
              How we verify community impact.
            </h2>
            <p className="type-body text-base text-paper/80">
              Every figure published on this site must correspond to documented field attendance logs, community acknowledgements, or audited financial records.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-paper/15 border-y border-paper/15">
            <div className="py-6 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E59D5C]">
                01 // Field Documentation
              </p>
              <p className="type-body text-sm sm:text-base text-paper/80">
                [Editable Note: Field coordinators record attendance, community consent, and initiative outcomes directly following each drive.]
              </p>
            </div>
            <div className="py-6 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E59D5C]">
                02 // Annual Financial Audits
              </p>
              <p className="type-body text-sm sm:text-base text-paper/80">
                [Editable Note: Allocation ratios and expenditure summaries will be linked directly to published annual audit statements.]
              </p>
            </div>
            <div className="py-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#E59D5C] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-paper/85">
                  Public Records & Audit Archive
                </span>
              </div>
              <Link
                href="/annual-reports"
                className="type-btn inline-flex items-center gap-2 text-[#E59D5C] hover:text-paper transition-colors"
              >
                Annual Reports <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fund Allocation Placeholder Band */}
      <section className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-ink/12 pb-6">
            <div>
              <p className="type-meta text-earth">RESOURCE ALLOCATION</p>
              <h2 className="mt-2 type-section-heading text-ink">
                Stewardship Breakdown
              </h2>
            </div>
            <Link
              href="/support-us"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-earth transition-colors"
            >
              Support & Transparency <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 border-t border-l border-ink/15 bg-paper">
            {supportContent.transparencyMetricsPlaceholder.map((item) => (
              <div
                key={item.label}
                className="border-r border-b border-ink/15 p-8 space-y-3"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-river">
                  {item.label}
                </p>
                <p className="type-stat text-5xl text-ink">{item.value}</p>
                <p className="text-xs text-ink/70 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

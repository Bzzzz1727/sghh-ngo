import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { VerifiedBankPanel } from "@/components/donations/VerifiedBankPanel";
import { siteIdentity, supportContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Support Us & Transparency",
  description:
    "Verified banking details, financial stewardship placeholders, and transparency notes for Shree Ganga Helping Hands Foundation.",
};

export default function SupportUsPage() {
  return (
    <>
      <PageHeader
        code="SUPPORT US // STEWARDSHIP & TRANSPARENCY"
        title="Accountable care, sustained together."
        subtitle={supportContent.intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Support Us" }]}
      />

      {/* Verified Banking Section */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-ink/12 pb-6">
            <div>
              <p className="type-meta text-ochre">01 // DIRECT BANKING</p>
              <h2 className="mt-2 type-section-heading text-ink">
                Official Bank Details
              </h2>
            </div>
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-2 text-ochre hover:text-ink transition-colors"
            >
              Open Donate Page <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <VerifiedBankPanel compact />
        </div>
      </section>

      {/* Transparency & Allocation Section */}
      <section className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-ink/12 pb-6">
            <div>
              <p className="type-meta text-ochre">
                02 // TRANSPARENCY FRAMEWORK
              </p>
              <h2 className="mt-2 type-section-heading text-ink">
                Fund allocation & records.
              </h2>
            </div>
            <Link
              href="/annual-reports"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
            >
              View Annual Reports <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                <p className="text-xs text-ink/65 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="border-l-2 border-ochre bg-paper p-6 sm:p-8 flex items-start gap-4">
            <ShieldCheck className="h-5 w-5 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                Statutory & Registration Placeholders
              </p>
              <p className="text-sm text-ink/75">
                {siteIdentity.registrationPlaceholder.legalStatus} ·{" "}
                {siteIdentity.registrationPlaceholder.registrationNumber} ·{" "}
                {siteIdentity.registrationPlaceholder.taxExemption}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

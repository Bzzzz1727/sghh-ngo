import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileText } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { reservedTransparencySlots } from "@/data/updates";
import { donationBankDetails } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Transparency & Future Documents",
  description:
    "Reserved space for future annual reports, financial statements, and 12A / 80G registration certificates of Shree Ganga Helping Hands Foundation.",
};

export default function AnnualReportsPage() {
  return (
    <>
      <PageHeader
        code="TRANSPARENCY // RESERVED DOCUMENT ARCHIVE"
        codeHi="पारदर्शिता // दस्तावेज़ अभिलेख"
        title="Transparency & Future Documents."
        titleHi="पारदर्शिता एवं भविष्य के दस्तावेज़।"
        subtitle={donationBankDetails.transparencyPolicy.summary}
        subtitleHi={donationBankDetails.transparencyPolicy.summaryHi}
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Support Us", labelHi: "पारदर्शिता", href: "/support-us" },
          { label: "Transparency Archive", labelHi: "दस्तावेज़ अभिलेख" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {reservedTransparencySlots.map((slot) => (
              <article
                key={slot.id}
                className="py-8 sm:py-10 grid gap-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3 space-y-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ochre block">
                    {slot.code}
                  </span>
                </div>

                <div className="md:col-span-6 space-y-2">
                  <h2 className="type-sub-heading text-2xl text-ink flex items-center gap-2.5">
                    <FileText className="h-5 w-5 text-river shrink-0" aria-hidden="true" />
                    <span>{slot.title}</span>
                  </h2>
                  <p className="type-body text-sm text-ink/75">{slot.note}</p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <span className="inline-flex items-center gap-2 border border-ink/20 bg-stone px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/75">
                    <Clock className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
                    {slot.status}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-2 bg-earth px-6 py-3.5 text-paper hover:bg-ink transition-colors"
            >
              View Verified Bank Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

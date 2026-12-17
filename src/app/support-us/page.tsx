import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileText, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { VerifiedBankPanel } from "@/components/donations/VerifiedBankPanel";
import { donationBankDetails, supportContent } from "@/data/siteContent";
import { reservedTransparencySlots } from "@/data/updates";

export const metadata: Metadata = {
  title: "Support Us & Transparency",
  description:
    "Verified Punjab National Bank details, 12A/80G certificate reserve, and transparency policy for Shree Ganga Helping Hands Foundation.",
};

export default function SupportUsPage() {
  return (
    <>
      <PageHeader
        code="SUPPORT US // DONATIONS & TRANSPARENCY"
        codeHi="सहयोग // दान एवं पारदर्शिता"
        title="Accountable care, sustained together."
        titleHi="पारदर्शी और जवाबदेह सामुदायिक सहयोग।"
        subtitle={supportContent.intro}
        subtitleHi="हमारे सत्यापित पंजाब नेशनल बैंक खाते में प्रत्यक्ष बैंक हस्तांतरण द्वारा श्री गंगा हेल्पिंग हैंड्स फाउंडेशन का सहयोग करें।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Support Us", labelHi: "पारदर्शिता" },
        ]}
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
          <VerifiedBankPanel />
        </div>
      </section>

      {/* Tax Registrations & Future Transparency Documents */}
      <section className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-ink/12 pb-6">
            <div>
              <p className="type-meta text-ochre">
                02 // TAX REGISTRATIONS &amp; FUTURE DOCUMENTS
              </p>
              <h2 className="mt-2 type-section-heading text-ink">
                12A, 80G &amp; Transparency Archive
              </h2>
            </div>
            <Link
              href="/annual-reports"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
            >
              Reserved Documents Space <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 border-t border-l border-ink/15 bg-paper">
            {reservedTransparencySlots.map((slot) => (
              <div
                key={slot.id}
                className="border-r border-b border-ink/15 p-8 flex flex-col justify-between gap-8"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-river">
                      {slot.code}
                    </span>
                    <FileText className="h-4 w-4 text-ink/40" aria-hidden="true" />
                  </div>
                  <h3 className="type-sub-heading text-xl text-ink">
                    {slot.title}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {slot.note}
                  </p>
                </div>

                <div className="border-t border-ink/12 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ochre">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{slot.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-l-2 border-ochre bg-paper p-6 sm:p-8 flex items-start gap-4">
            <ShieldCheck className="h-5 w-5 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                Receipts &amp; Financial Statements Notice
              </p>
              <p className="text-sm text-ink/75 leading-relaxed">
                {donationBankDetails.receiptNotice}{" "}
                {donationBankDetails.transparencyPolicy.summary}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

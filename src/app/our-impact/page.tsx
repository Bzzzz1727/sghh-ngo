import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileText } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PressClippingsSection } from "@/components/editorial/PressClippingsSection";
import { Reveal } from "@/components/editorial/Reveal";
import { donationBankDetails, impactData } from "@/data/siteContent";
import { reservedTransparencySlots } from "@/data/updates";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Approximate community outreach figures and newspaper press coverage for Shree Ganga Helping Hands Foundation.",
};

export default function OurImpactPage() {
  return (
    <>
      <PageHeader
        code="OUTREACH // IMPACT & ACHIEVEMENTS"
        codeHi="प्रभाव // पहुँच एवं उपलब्धियाँ"
        title="Measured by real lives, not claims."
        titleHi="दावों से नहीं, वास्तविक जीवन में बदलाव से मापन।"
        subtitle="Approximate community outreach figures provided by Shree Ganga Helping Hands Foundation, alongside newspaper coverage of our activities."
        subtitleHi="श्री गंगा हेल्पिंग हैंड्स फाउंडेशन द्वारा साझा किए गए अनुमानित सामुदायिक पहुँच आँकड़े और समाचार पत्र कतरनें।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Our Impact", labelHi: "हमारा प्रभाव" },
        ]}
      />

      {/* Primary Outreach Figures (Non-Audited Approximate Estimates) */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="border-l-2 border-earth pl-5 py-1 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 leading-relaxed">
              {impactData.verificationNotice}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
            {impactData.metrics.map((metric, idx) => (
              <Reveal
                key={metric.id}
                delay={idx * 0.08}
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

                <div className="space-y-3">
                  <p className="type-stat text-5xl sm:text-6xl text-earth">
                    {metric.valuePlaceholder}
                  </p>
                  <h2 className="type-sub-heading text-xl text-ink">
                    {metric.category}
                  </h2>
                  {metric.explanation && (
                    <p className="type-body text-sm text-ink/75">
                      {metric.explanation}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SGHHF in the News — Newspaper Coverage Gallery */}
      <PressClippingsSection />

      {/* Reserved Future Transparency & Tax Certificates Band */}
      <section className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-ink/12 pb-6">
            <div className="space-y-2">
              <p className="type-meta text-earth">PUBLIC RECORDS</p>
              <h2 className="type-section-heading text-ink">
                Registrations &amp; Future Transparency
              </h2>
              <p className="type-body text-sm text-ink/75 max-w-2xl">
                {donationBankDetails.transparencyPolicy.summary}
              </p>
            </div>
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-earth transition-colors shrink-0"
            >
              Donations &amp; Transparency <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 border-t border-l border-ink/15 bg-paper">
            {reservedTransparencySlots.map((slot) => (
              <div
                key={slot.id}
                className="border-r border-b border-ink/15 p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-river">
                      {slot.code}
                    </span>
                    <FileText className="h-4 w-4 text-ink/40" aria-hidden="true" />
                  </div>
                  <h3 className="type-sub-heading text-xl text-ink">
                    {slot.title}
                  </h3>
                  <p className="text-xs text-ink/70 leading-relaxed">
                    {slot.note}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ochre">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {slot.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

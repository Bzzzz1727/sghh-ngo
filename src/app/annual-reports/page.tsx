import type { Metadata } from "next";
import { FileText, Clock } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { annualReportsData } from "@/data/updates";

export const metadata: Metadata = {
  title: "Annual Reports",
  description:
    "Public archive of Shree Ganga Helping Hands Foundation annual activity and financial audit report placeholders.",
};

export default function AnnualReportsPage() {
  return (
    <>
      <PageHeader
        code="GOVERNANCE // ANNUAL REPORTS"
        title="Public records & audited statements."
        subtitle="A dedicated archive for SGHHF's annual reports, audited financial statements, and statutory compliance records. Upload PDFs to /public/reports/ when verified."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Annual Reports" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {annualReportsData.map((report) => (
              <article
                key={report.id}
                className="py-8 sm:py-10 grid gap-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3 space-y-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ochre block">
                    {report.fiscalYear}
                  </span>
                  <p className="font-mono text-[11px] text-ink/55">
                    {report.fileMeta}
                  </p>
                </div>

                <div className="md:col-span-6 space-y-2">
                  <h2 className="type-sub-heading text-2xl text-ink flex items-center gap-2.5">
                    <FileText className="h-5 w-5 text-river shrink-0" aria-hidden="true" />
                    <span>{report.title}</span>
                  </h2>
                  <p className="type-body text-sm text-ink/75">
                    {report.highlightsPlaceholder}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <span className="inline-flex items-center gap-2 border border-ink/20 bg-stone px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/75">
                    <Clock className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
                    {report.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

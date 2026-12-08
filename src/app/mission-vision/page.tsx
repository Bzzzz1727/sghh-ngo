import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { aboutContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "Mission, vision, and guiding values placeholders of Shree Ganga Helping Hands Foundation.",
};

export default function MissionVisionPage() {
  return (
    <>
      <PageHeader
        code="PURPOSE // MISSION & VISION"
        title="Rooted in humanity. United by change."
        subtitle="A movement of care grounded in dignity, collective action, and transparent community stewardship."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Mission & Vision" },
        ]}
      />

      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="border-l-2 border-ochre pl-6 sm:pl-10 space-y-4">
            <p className="type-meta text-ochre">VISION STATEMENT PLACEHOLDER</p>
            <h2 className="type-sub-heading text-2xl sm:text-4xl text-ink">
              {aboutContent.vision.statement}
            </h2>
          </div>

          <div className="border-l-2 border-river pl-6 sm:pl-10 space-y-4">
            <p className="type-meta text-river">MISSION STATEMENT PLACEHOLDER</p>
            <p className="type-sub-heading text-xl sm:text-3xl text-ink">
              {aboutContent.mission.statement}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="type-section-heading text-ink mb-10">
            Core Operating Values
          </h2>
          <div className="grid sm:grid-cols-2 border-t border-l border-ink/15 bg-paper">
            {aboutContent.values.map((v) => (
              <div
                key={v.index}
                className="border-r border-b border-ink/15 p-8 space-y-3"
              >
                <span className="font-mono text-xs text-ochre">{v.index}</span>
                <h3 className="type-sub-heading text-2xl text-ink">{v.title}</h3>
                <p className="type-body text-sm sm:text-base text-ink/75">
                  {v.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/our-work"
              className="type-btn inline-flex items-center gap-2 bg-ink px-7 py-4 text-paper hover:bg-ochre transition-colors"
            >
              Explore Our Work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/annual-reports"
              className="type-btn inline-flex items-center gap-2 border border-ink/30 px-7 py-4 text-ink hover:border-ochre hover:text-ochre transition-colors"
            >
              View Annual Reports
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

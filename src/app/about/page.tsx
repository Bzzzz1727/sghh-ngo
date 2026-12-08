import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { aboutContent, siteIdentity } from "@/data/siteContent";
import { teamMembersData } from "@/data/updates";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Organisation history, vision, mission, core values, and governance placeholders for Shree Ganga Helping Hands Foundation.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        code="ABOUT // FOUNDATION DOSSIER"
        title="Shree Ganga Helping Hands Foundation"
        subtitle={siteIdentity.shortDescription}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* History + Documentary Plate */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="type-meta text-ochre">01 // ORIGINS & CONTEXT</p>
            <h2 className="type-section-heading text-ink">
              {aboutContent.historyHeading}
            </h2>
            <div className="space-y-5 type-body text-base sm:text-lg text-ink/80">
              {aboutContent.historyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="border-l-2 border-river pl-5 py-1 space-y-1.5 mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-river">
                Statutory & Registration Placeholders
              </p>
              <p className="font-mono text-xs text-ink/80">
                {siteIdentity.registrationPlaceholder.legalStatus}
              </p>
              <p className="font-mono text-xs text-ink/65">
                {siteIdentity.registrationPlaceholder.registrationNumber} ·{" "}
                {siteIdentity.registrationPlaceholder.taxExemption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DocumentaryPlate
              code="PLATE A1 / ARCHIVAL"
              aspect="4:5 Documentary Frame"
              aspectClass="aspect-[4/5]"
              caption="[PHOTOGRAPH PLACEHOLDER: Replace with founding community gathering or field coordination photograph.]"
              locationMeta="[Registered Region Placeholder]"
              tone="river"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission Split (Brand River Slate Contrast) */}
      <section className="bg-river-deep text-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-2 border-t border-paper/15 pt-12">
            <div className="space-y-4">
              <p className="type-meta text-[#E59D5C]">
                02 // {aboutContent.vision.label}
              </p>
              <h2 className="type-sub-heading text-3xl text-paper">
                Where the work leads.
              </h2>
              <p className="type-body text-base text-paper/80">
                {aboutContent.vision.statement}
              </p>
            </div>

            <div className="space-y-4">
              <p className="type-meta text-[#E59D5C]">
                03 // {aboutContent.mission.label}
              </p>
              <h2 className="type-sub-heading text-3xl text-paper">
                How we show up daily.
              </h2>
              <p className="type-body text-base text-paper/80">
                {aboutContent.mission.statement}
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-paper/15 flex justify-end">
            <Link
              href="/mission-vision"
              className="type-btn inline-flex items-center gap-2 text-paper hover:text-[#E59D5C] transition-colors"
            >
              Mission & Vision Page <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values (Thin Rules, No Boxes) */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="type-meta text-ochre">04 // GUIDING VALUES</p>
          <h2 className="mt-3 type-section-heading text-ink mb-12">
            Principles shaping our fieldwork.
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
            {aboutContent.values.map((val) => (
              <div
                key={val.index}
                className="border-r border-b border-ink/15 p-7 sm:p-8 space-y-4"
              >
                <span className="font-mono text-xs text-ochre block">
                  {val.index}
                </span>
                <h3 className="type-sub-heading text-xl text-ink">{val.title}</h3>
                <p className="type-body text-sm text-ink/70">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-ink/12 pb-6 mb-12">
            <div>
              <p className="type-meta text-ochre">05 // PEOPLE & STEWARDSHIP</p>
              <h2 className="mt-2 type-section-heading text-ink">
                Trustees & coordinators.
              </h2>
            </div>
            <Link
              href="/team"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
            >
              Full Team Directory <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {teamMembersData.slice(0, 3).map((member) => (
              <div key={member.id} className="space-y-5">
                <DocumentaryPlate
                  code={member.plateCode}
                  aspectClass="aspect-[4/4]"
                  caption="[PORTRAIT PLACEHOLDER: Replace with verified team portrait.]"
                  tone="sand"
                  hideCaption
                />
                <div className="border-b border-ink/12 pb-5 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ochre">
                    {member.group}
                  </p>
                  <h3 className="type-sub-heading text-xl text-ink">
                    {member.namePlaceholder}
                  </h3>
                  <p className="font-mono text-xs text-river">
                    {member.rolePlaceholder}
                  </p>
                  <p className="text-sm text-ink/70 leading-relaxed pt-1">
                    {member.bioPlaceholder}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

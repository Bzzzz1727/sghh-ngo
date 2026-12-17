import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { VolunteerTeamPhoto } from "@/components/editorial/VolunteerTeamPhoto";
import { LeadershipSection } from "@/components/editorial/LeadershipSection";
import { Reveal } from "@/components/editorial/Reveal";
import { aboutContent, siteIdentity } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established on 21 October 2023, Shree Ganga Helping Hands Foundation (SGHHF) works across Uttar Pradesh through awareness, meaningful assistance and collective action.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        code={`ABOUT // ${siteIdentity.shortName} · ${siteIdentity.uniqueId}`}
        codeHi={`परिचय // ${siteIdentity.shortName} · ${siteIdentity.uniqueId}`}
        title="Shree Ganga Helping Hands Foundation"
        titleHi="श्री गंगा हेल्पिंग हैंड्स फाउंडेशन"
        subtitle={siteIdentity.shortDescription}
        subtitleHi={siteIdentity.hindi.shortDescription}
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "About Us", labelHi: "संस्था परिचय" },
        ]}
      />

      {/* About Copy + Verified Organisation Identity + Documentary Plate */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <Reveal className="space-y-6">
              <p className="type-meta text-ochre">01 // ABOUT THE FOUNDATION</p>
              <h2 className="type-section-heading text-ink">
                {aboutContent.historyHeading}
              </h2>
              <div className="space-y-5 type-body text-base sm:text-lg text-ink/80">
                {aboutContent.historyParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            {/* Verified Organisation Dossier */}
            <Reveal delay={0.1}>
              <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-5 border-y border-ink/15 py-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ochre">
                    Official Name
                  </dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-ink">
                    {siteIdentity.name} ({siteIdentity.shortName})
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ochre">
                    Organisation Unique ID
                  </dt>
                  <dd className="mt-1 font-mono text-sm text-ink">
                    {siteIdentity.uniqueId}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-river">
                    Date of Establishment
                  </dt>
                  <dd className="mt-1 font-sans text-sm text-ink/85">
                    {siteIdentity.establishedDate}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-river">
                    Geographical Reach
                  </dt>
                  <dd className="mt-1 font-sans text-sm text-ink/85">
                    {siteIdentity.geographicalReach}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <DocumentaryPlate
              code="PLATE A1 / ARCHIVAL"
              aspect="4:5 Documentary Frame"
              aspectClass="aspect-[4/5]"
              caption="[PHOTOGRAPH PLACEHOLDER: Replace with founding community gathering or field coordination photograph.]"
              locationMeta={siteIdentity.geographicalReach}
              tone="river"
            />
          </div>
        </div>
      </section>

      {/* Official Volunteer Team Photograph */}
      <VolunteerTeamPhoto />

      {/* Mission & Vision Split (Brand River Slate Contrast) */}
      <section className="bg-river-deep text-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-2 border-t border-paper/15 pt-12">
            <Reveal className="border-l-2 border-[#E59D5C] pl-6 space-y-4">
              <p className="type-meta text-[#E59D5C]">
                02 // {aboutContent.mission.label}
              </p>
              <h2 className="type-sub-heading text-3xl text-paper">
                How we act daily.
              </h2>
              <p className="type-body text-base sm:text-lg text-paper/85 leading-relaxed">
                {aboutContent.mission.statement}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="border-l-2 border-river pl-6 space-y-4">
              <p className="type-meta text-[#7CC7CF]">
                03 // {aboutContent.vision.label}
              </p>
              <h2 className="type-sub-heading text-3xl text-paper">
                Where the work leads.
              </h2>
              <p className="type-body text-base sm:text-lg text-paper/85 leading-relaxed">
                {aboutContent.vision.statement}
              </p>
            </Reveal>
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

      {/* Guiding Principles (Three Central Highlights) */}
      <section className="border-b border-ink/12 bg-stone/45 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="type-meta text-ochre">04 // GUIDING PRINCIPLES</p>
            <h2 className="mt-3 type-section-heading text-ink mb-12">
              Three pillars guiding our work.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 border-t border-l border-ink/15 bg-paper">
            {aboutContent.values.map((val, idx) => (
              <Reveal
                key={val.index}
                delay={idx * 0.08}
                className="border-r border-b border-ink/15 p-8 sm:p-10 space-y-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-ochre block">
                  {val.index}
                </span>
                <h3 className="type-section-heading text-3xl sm:text-4xl text-ink">
                  {val.title}
                </h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <LeadershipSection
        sectionCode="05 // LEADERSHIP & STEWARDSHIP"
        heading="Leadership Team"
        showDirectoryLink
      />
    </>
  );
}

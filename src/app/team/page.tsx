import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/editorial/PageHeader";
import { LeadershipSection } from "@/components/editorial/LeadershipSection";
import { VolunteerTeamPhoto } from "@/components/editorial/VolunteerTeamPhoto";
import { siteIdentity } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Leadership & Our Team",
  description:
    "Leadership team and volunteers of Shree Ganga Helping Hands Foundation (SGHHF).",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        code={`PEOPLE // ${siteIdentity.shortName} · ${siteIdentity.uniqueId}`}
        codeHi={`नेतृत्व // ${siteIdentity.shortName} · ${siteIdentity.uniqueId}`}
        title="The people behind the work."
        titleHi="कार्य के पीछे के लोग।"
        subtitle={`Established on ${siteIdentity.establishedDate} · ${siteIdentity.geographicalReach}`}
        subtitleHi={`स्थापना: ${siteIdentity.establishedDateHi} · ${siteIdentity.geographicalReachHi}`}
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "About", labelHi: "परिचय", href: "/about" },
          { label: "Our Team", labelHi: "हमारी टीम" },
        ]}
      />

      <LeadershipSection
        sectionCode="01 // LEADERSHIP TEAM"
        heading="Foundation Leadership"
      />

      <VolunteerTeamPhoto surface="stone" />

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="bg-river-deep text-paper p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="type-meta text-[#E59D5C]">Join Field Operations</p>
              <p className="mt-2 type-sub-heading text-2xl text-paper">
                Interested in contributing as a volunteer?
              </p>
            </div>
            <Link
              href="/volunteer"
              className="type-btn inline-flex items-center justify-center bg-earth px-6 py-4 text-paper hover:bg-paper hover:text-ink transition-colors shrink-0"
            >
              Volunteer Intake Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

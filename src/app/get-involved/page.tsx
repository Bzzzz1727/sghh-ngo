import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { VolunteerSectionWorkspace } from "@/components/forms/VolunteerSectionWorkspace";
import { PartnershipSectionWorkspace } from "@/components/forms/PartnershipSectionWorkspace";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, partner, or participate in community initiatives with Shree Ganga Helping Hands Foundation.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        code="PARTICIPATE // GET INVOLVED"
        codeHi="सहभागिता // जुड़ें"
        title="Be part of something that matters."
        titleHi="सार्थक बदलाव की पहल का हिस्सा बनें।"
        subtitle="Collective care becomes resilient when ordinary citizens, educators, institutions, and community groups step forward together."
        subtitleHi="जब नागरिक, शिक्षक, संस्थान और सामुदायिक समूह एक साथ आगे आते हैं, तो सामूहिक सहयोग सशक्त बनता है।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Get Involved", labelHi: "सहभागिता" },
        ]}
      />

      {/* Participation Pathways (Brand River Slate Contrast) */}
      <section className="bg-river-deep text-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid md:grid-cols-3 border-t border-paper/15 divide-y md:divide-y-0 md:divide-x divide-paper/15">
          <div className="py-8 md:py-10 md:pr-8 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#E59D5C] block">
                01
              </span>
              <h2 className="type-sub-heading text-2xl text-paper">
                Volunteer With Us
              </h2>
              <p className="type-body text-sm text-paper/80">
                Join outside the existing team across Community Outreach, Education &amp; Mentorship, Events &amp; Campaigns, or Creative &amp; Digital Support.
              </p>
            </div>
            <a
              href="#volunteer-with-us"
              className="type-btn inline-flex items-center gap-2 text-paper hover:text-[#E59D5C] transition-colors"
            >
              Volunteer Application <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="py-8 md:py-10 md:px-8 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#E59D5C] block">
                02
              </span>
              <h2 className="type-sub-heading text-2xl text-paper">
                Partner With Us
              </h2>
              <p className="type-body text-sm text-paper/80">
                Collaborate as an NGO, school, college, company, community group, or individual on initiatives, education, awareness, and welfare activities.
              </p>
            </div>
            <a
              href="#partner-with-us"
              className="type-btn inline-flex items-center gap-2 text-paper hover:text-[#E59D5C] transition-colors"
            >
              Let&apos;s Create Change Together <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="py-8 md:py-10 md:pl-8 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#E59D5C] block">
                03
              </span>
              <h2 className="type-sub-heading text-2xl text-paper">
                Direct Support &amp; Stewardship
              </h2>
              <p className="type-body text-sm text-paper/75">
                Support community initiatives directly through our verified Punjab National Bank (PNB) transfer details and transparency overview.
              </p>
            </div>
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-2 text-[#E59D5C] hover:text-paper transition-colors"
            >
              Donate &amp; Bank Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Volunteer With Us Subsection */}
      <div id="volunteer-with-us" className="scroll-mt-20">
        <VolunteerSectionWorkspace />
      </div>

      {/* Dedicated Partner With Us Subsection */}
      <PartnershipSectionWorkspace surface="stone" />
    </>
  );
}

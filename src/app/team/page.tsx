import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/editorial/PageHeader";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { teamMembersData } from "@/data/updates";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Trustees, field leadership, and volunteer coordinators of Shree Ganga Helping Hands Foundation (editable placeholders).",
};

const groups = [
  "Trustees & Governance",
  "Field Leadership",
  "Advisory & Volunteers",
] as const;

export default function TeamPage() {
  return (
    <>
      <PageHeader
        code="PEOPLE // OUR TEAM"
        title="The people behind the movement of care."
        subtitle="Editable directory placeholders for SGHHF trustees, field coordinators, advisors, and regional volunteer leads."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Our Team" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-20">
          {groups.map((groupName) => {
            const members = teamMembersData.filter((m) => m.group === groupName);
            return (
              <div key={groupName} className="space-y-10">
                <div className="border-b border-ink/15 pb-4 flex items-baseline justify-between">
                  <h2 className="type-sub-heading text-3xl text-ink">{groupName}</h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                    {members.length} Entries
                  </span>
                </div>

                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                  {members.map((member) => (
                    <article key={member.id} className="space-y-5">
                      <DocumentaryPlate
                        code={member.plateCode}
                        aspectClass="aspect-[4/4.3]"
                        caption="[PORTRAIT PLACEHOLDER: Replace with verified photograph.]"
                        tone="ink"
                        hideCaption
                      />
                      <div className="space-y-2 border-b border-ink/12 pb-5">
                        <h3 className="type-sub-heading text-2xl text-ink">
                          {member.namePlaceholder}
                        </h3>
                        <p className="font-mono text-xs text-ochre">
                          {member.rolePlaceholder}
                        </p>
                        <p className="type-body text-sm text-ink/75 pt-1">
                          {member.bioPlaceholder}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="bg-river-deep text-paper p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="type-meta text-[#E59D5C]">Join Field Operations</p>
              <p className="mt-2 type-sub-heading text-2xl text-paper">
                Interested in contributing as a volunteer or coordinator?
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

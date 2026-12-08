import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { campaignsData } from "@/data/projects";

export const metadata: Metadata = {
  title: "Campaigns",
  description:
    "Focused seasonal and community mobilisation campaigns by Shree Ganga Helping Hands Foundation (editable placeholders).",
};

export default function CampaignsPage() {
  return (
    <>
      <PageHeader
        code="OUR WORK // CAMPAIGNS"
        title="Focused drives & seasonal mobilisations."
        subtitle="Campaigns represent time-bound collective efforts under SGHHF. All campaign titles, timelines, and regions below are editable placeholders."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Work", href: "/our-work" },
          { label: "Campaigns" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {campaignsData.map((cmp) => (
              <article
                key={cmp.id}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3 space-y-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ochre block">
                    {cmp.code}
                  </span>
                  <p className="font-mono text-xs text-ink/60">
                    {cmp.timelinePlaceholder}
                  </p>
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-river">
                    {cmp.status}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h2 className="type-sub-heading text-2xl sm:text-3xl text-ink">
                    {cmp.title}
                  </h2>
                  <p className="font-mono text-xs text-ink/55">
                    {cmp.regionPlaceholder}
                  </p>
                  <p className="type-body text-sm sm:text-base text-ink/75 pt-1">
                    {cmp.description}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <Link
                    href={cmp.ctaHref}
                    className="type-btn inline-flex items-center gap-2 border border-ink/30 px-5 py-3 text-ink hover:bg-ink hover:text-paper transition-colors"
                  >
                    Participate <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

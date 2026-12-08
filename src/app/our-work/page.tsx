import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { ourWorkSectionData } from "@/data/siteContent";
import { projectsData } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Work — Initiatives & Projects",
  description:
    "Explore Shree Ganga Helping Hands Foundation's editable cause initiatives and project dossiers.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        code="OUR WORK // INITIATIVES & PROJECTS"
        title="Initiatives & Field Dossiers."
        subtitle="Browse SGHHF's editable cause initiatives and project dossiers. Select any initiative below to view the full project template."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
      />

      {/* Numbered Cause Index */}
      <section className="border-b border-ink/12 bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="type-meta text-ochre mb-8">
            INITIATIVE INDEX (EDITABLE PLACEHOLDERS)
          </p>
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {ourWorkSectionData.initiatives.map((item) => (
              <div
                id={item.id}
                key={item.id}
                className="py-6 grid gap-4 md:grid-cols-12 md:items-center scroll-mt-24"
              >
                <span className="md:col-span-1 font-mono text-xs text-ochre">
                  {item.number}
                </span>
                <h2 className="md:col-span-4 type-sub-heading text-xl text-ink">
                  {item.title}
                </h2>
                <p className="md:col-span-5 text-sm text-ink/75 leading-relaxed">
                  {item.description}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <Link
                    href={item.href}
                    className="type-btn inline-flex items-center gap-1.5 text-ink hover:text-ochre transition-colors"
                  >
                    Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Dossiers */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-ink/12 pb-6 mb-14 gap-4">
            <div>
              <p className="type-meta text-river">PROJECT DOSSIERS</p>
              <h2 className="mt-2 type-section-heading text-ink">
                Field Dossiers & Activities
              </h2>
            </div>
            <Link
              href="/campaigns"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
            >
              View Campaigns <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-14 md:grid-cols-2">
            {projectsData.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between border-b border-ink/12 pb-10"
              >
                <div className="space-y-6">
                  <Link href={`/our-work/${project.slug}`} className="block">
                    <DocumentaryPlate
                      code={project.plate.code}
                      aspect={project.plate.aspect}
                      aspectClass="aspect-[16/10]"
                      caption={project.plate.caption}
                      locationMeta={project.locationPlaceholder}
                      tone={project.plate.tone}
                    />
                  </Link>

                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                        {project.code} · {project.causeRef}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="type-sub-heading text-2xl sm:text-3xl text-ink">
                      <Link
                        href={`/our-work/${project.slug}`}
                        className="hover:text-ochre transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <div className="flex flex-wrap gap-5 font-mono text-xs text-ink/60">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-river" aria-hidden="true" />
                        {project.datePlaceholder}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
                        {project.locationPlaceholder}
                      </span>
                    </div>

                    <p className="type-body text-sm sm:text-base text-ink/75">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <Link
                    href={`/our-work/${project.slug}`}
                    className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
                  >
                    Open Project Dossier <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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

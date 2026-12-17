import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { Reveal } from "@/components/editorial/Reveal";
import { ourWorkSectionData, siteIdentity } from "@/data/siteContent";
import { projectsData } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Work — Community Initiatives",
  description:
    "Explore the community initiatives carried out and supported by Shree Ganga Helping Hands Foundation (SGHHF).",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        code={`OUR WORK // ${siteIdentity.shortName} INITIATIVES`}
        codeHi={`हमारा कार्य // ${siteIdentity.shortName} पहलें`}
        title="Community Initiatives."
        titleHi="सामुदायिक पहलें।"
        subtitle={ourWorkSectionData.intro}
        subtitleHi={ourWorkSectionData.introHi}
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Our Work", labelHi: "हमारा कार्य" },
        ]}
      />

      {/* Numbered Initiative Index */}
      <section className="border-b border-ink/12 bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="type-meta text-ochre mb-8">
            VERIFIED COMMUNITY INITIATIVES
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
                <div className="md:col-span-4 space-y-1">
                  <h2 className="type-sub-heading text-xl text-ink">
                    {item.title}
                  </h2>
                  {item.location && (
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-river">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {item.location}
                    </p>
                  )}
                </div>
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

      {/* Documentary Initiative Spreads */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-ink/12 pb-6 mb-14 gap-4">
            <div>
              <p className="type-meta text-river">INITIATIVE ARCHIVE</p>
              <h2 className="mt-2 type-section-heading text-ink">
                Activities on the Ground
              </h2>
            </div>
            <Link
              href="/volunteer"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
            >
              Volunteer With Us <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-14 md:grid-cols-2">
            {projectsData.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={(idx % 2) * 0.08}
                className="flex flex-col justify-between border-b border-ink/12 pb-10"
              >
                <article className="flex flex-col justify-between h-full">
                  <div className="space-y-6">
                    <Link href={`/our-work/${project.slug}`} className="block">
                      {project.plate.imageSrc ? (
                        <DocumentaryPlate
                          code={project.plate.code}
                          aspect={project.plate.aspect}
                          aspectClass="aspect-[16/10]"
                          imageSrc={project.plate.imageSrc}
                          imageAlt={project.plate.imageAlt}
                          imageFit={project.plate.imageFit}
                          caption={project.plate.caption}
                          locationMeta={project.location}
                          tone={project.plate.tone}
                        />
                      ) : (
                        <div className="border border-ink/15 bg-stone/55 p-8 sm:p-10 space-y-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-river">
                              {project.plate.code}
                            </span>
                            {project.location && (
                              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
                                {project.location}
                              </span>
                            )}
                          </div>
                          <p className="type-editorial-quote text-xl sm:text-2xl leading-snug text-ink">
                            {project.plate.caption}
                          </p>
                        </div>
                      )}
                    </Link>

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                          {project.code}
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

                      {project.location && (
                        <div className="flex flex-wrap gap-5 font-mono text-xs text-ink/65">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-river" aria-hidden="true" />
                            {project.location}
                          </span>
                        </div>
                      )}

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
                      View Initiative <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

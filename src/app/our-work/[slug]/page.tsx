import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { projectsData } from "@/data/projects";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-paper">
      <header className="border-b border-ink/12 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 space-y-6">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/60 hover:text-ochre transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to Our Work
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
            <span className="text-ochre">{project.code}</span>
            <span className="text-ink/35">/</span>
            <span className="text-river">{project.causeRef}</span>
            <span className="text-ink/35">/</span>
            <span className="text-ink/60">{project.status}</span>
          </div>

          <h1 className="type-page-title text-ink">{project.title}</h1>

          <div className="flex flex-wrap gap-6 font-mono text-xs text-ink/65 pt-2">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-river" aria-hidden="true" />
              {project.datePlaceholder}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-ochre" aria-hidden="true" />
              {project.locationPlaceholder}
            </span>
          </div>
        </div>
      </header>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 space-y-14">
          <DocumentaryPlate
            code={project.plate.code}
            aspect={project.plate.aspect}
            aspectClass="aspect-[16/9]"
            caption={project.plate.caption}
            locationMeta={project.locationPlaceholder}
            tone={project.plate.tone}
          />

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <h2 className="type-sub-heading text-2xl sm:text-3xl text-ink">
                Field Dossier Summary
              </h2>
              <p className="type-body text-base sm:text-lg text-ink/80">
                {project.fullSummaryPlaceholder}
              </p>

              <div className="border-t border-ink/12 pt-8 space-y-3">
                <h3 className="type-meta text-ochre">
                  Community Context (Editable)
                </h3>
                <p className="type-body text-base text-ink/75">
                  {project.communityContextPlaceholder}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-stone p-7 space-y-6 self-start">
              <p className="type-meta text-river">Objectives Checklist</p>
              <ul className="space-y-3 text-sm text-ink/80">
                {project.objectivesPlaceholder.map((obj, idx) => (
                  <li
                    key={idx}
                    className="border-b border-ink/12 pb-3 last:border-b-0"
                  >
                    {obj}
                  </li>
                ))}
              </ul>
              <div className="pt-2 space-y-3">
                <Link
                  href="/volunteer"
                  className="type-btn block w-full text-center bg-ink px-4 py-3.5 text-paper hover:bg-ochre transition-colors"
                >
                  Volunteer for This Work
                </Link>
                <Link
                  href="/donate"
                  className="type-btn block w-full text-center border border-ink/30 px-4 py-3.5 text-ink hover:border-ochre hover:text-ochre transition-colors"
                >
                  Support Initiative
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}

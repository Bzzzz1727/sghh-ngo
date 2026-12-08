import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { storiesData } from "@/data/stories";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";

export async function generateStaticParams() {
  return storiesData.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = storiesData.find((s) => s.slug === slug);
  if (!story) return { title: "Story Not Found" };
  return {
    title: story.title,
    description: story.excerpt,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const storyIndex = storiesData.findIndex((s) => s.slug === slug);
  if (storyIndex === -1) {
    notFound();
  }

  const story = storiesData[storyIndex];
  const nextStory = storiesData[(storyIndex + 1) % storiesData.length];

  return (
    <article className="bg-paper">
      <header className="border-b border-ink/12 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/60 hover:text-ochre transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to Stories
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
            <span className="text-ochre">{story.issueNumber}</span>
            <span className="text-ink/35">/</span>
            <span className="text-river">{story.perspective}</span>
            <span className="text-ink/35">/</span>
            <span className="text-ink/60">{story.datePlaceholder}</span>
          </div>

          <h1 className="type-page-title text-ink">{story.title}</h1>

          <p className="type-lead text-lg sm:text-xl text-ink/75">
            {story.subtitlePlaceholder}
          </p>

          <div className="border-t border-ink/12 pt-4 flex flex-wrap gap-6 font-mono text-xs text-ink/55">
            <span>Subject: {story.subjectPlaceholder}</span>
            <span>Location: {story.locationPlaceholder}</span>
          </div>
        </div>
      </header>

      <section className="py-14 sm:py-20 border-b border-ink/12">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-12">
          <DocumentaryPlate
            code={story.plate.code}
            aspect={story.plate.aspect}
            aspectClass="aspect-[16/10]"
            caption={story.plate.caption}
            locationMeta={story.locationPlaceholder}
            tone={story.plate.tone}
          />

          <blockquote className="border-l-2 border-ochre pl-6 py-2 type-editorial-quote text-2xl sm:text-3xl text-ink">
            {story.pullQuotePlaceholder}
          </blockquote>

          <div className="space-y-6 type-body text-base sm:text-lg text-ink/85">
            {story.bodyPlaceholder.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="border-l-2 border-river bg-stone/60 p-5 font-mono text-xs text-ink/70">
            EDITORIAL CONSENT PLACEHOLDER: Ensure signed photographic and narrative consent is filed before replacing placeholder text with named individuals.
          </div>
        </div>
      </section>

      <section className="bg-stone py-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="type-meta text-ochre">Next Dispatch</p>
            <p className="mt-2 type-sub-heading text-2xl text-ink">{nextStory.title}</p>
          </div>
          <Link
            href={`/stories/${nextStory.slug}`}
            className="type-btn inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-paper hover:bg-ochre transition-colors shrink-0"
          >
            Read Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}

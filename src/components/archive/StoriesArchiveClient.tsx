"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { storiesData, StoryItem } from "@/data/stories";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";

const perspectives: Array<"All" | StoryItem["perspective"]> = [
  "All",
  "Community Story",
  "Volunteer Experience",
  "Testimonial",
  "Foundation Activity",
];

export function StoriesArchiveClient() {
  const [filter, setFilter] = useState<"All" | StoryItem["perspective"]>("All");

  const visibleStories =
    filter === "All"
      ? storiesData
      : storiesData.filter((story) => story.perspective === filter);

  return (
    <div className="space-y-10">
      {/* Perspective Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-ink/12 pb-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55 mr-2">
          Filter:
        </span>
        {perspectives.map((p) => {
          const active = filter === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => setFilter(p)}
              className={`type-btn border px-3.5 py-2 transition-colors cursor-pointer ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 bg-paper text-ink/70 hover:border-ochre hover:text-ochre"
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>

      {/* Editorial Story Rows */}
      <div className="divide-y divide-ink/12 border-b border-ink/12">
        {visibleStories.map((story) => (
          <article
            key={story.slug}
            className="grid gap-10 py-12 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <Link href={`/stories/${story.slug}`} className="block">
                <DocumentaryPlate
                  code={story.plate.code}
                  aspect={story.plate.aspect}
                  aspectClass="aspect-[16/10]"
                  caption={story.plate.caption}
                  locationMeta={story.locationPlaceholder}
                  tone={story.plate.tone}
                />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-ochre">{story.issueNumber}</span>
                <span className="text-ink/35">/</span>
                <span className="text-river">{story.perspective}</span>
                <span className="text-ink/35">/</span>
                <span className="text-ink/55">{story.datePlaceholder}</span>
              </div>

              <h2 className="type-sub-heading text-2xl sm:text-3xl lg:text-4xl text-ink">
                <Link
                  href={`/stories/${story.slug}`}
                  className="hover:text-ochre transition-colors"
                >
                  {story.title}
                </Link>
              </h2>

              <p className="type-body text-base text-ink/75">
                {story.excerpt}
              </p>

              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">
                {story.subjectPlaceholder} · {story.locationPlaceholder}
              </p>

              <div className="pt-2">
                <Link
                  href={`/stories/${story.slug}`}
                  className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors"
                >
                  Read Full Story <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

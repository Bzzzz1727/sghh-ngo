import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { FeaturedVideoPlayer } from "@/components/editorial/FeaturedVideoPlayer";
import { StoriesArchiveClient } from "@/components/archive/StoriesArchiveClient";
import { Reveal } from "@/components/editorial/Reveal";
import { communityMomentVideos } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Stories & Community Moments",
  description:
    "Video moments from the field and community narratives documenting Shree Ganga Helping Hands Foundation's activities.",
};

export default function StoriesPage() {
  const [leadVideo, ...shortVideos] = communityMomentVideos;

  return (
    <>
      <PageHeader
        code="STORIES // COMMUNITY MOMENTS"
        codeHi="कहानियाँ // सामुदायिक पल"
        title="Stories & Community Moments."
        titleHi="कहानियाँ एवं सामुदायिक पल।"
        subtitle="Original field videos and community moments documenting Shree Ganga Helping Hands Foundation's initiatives."
        subtitleHi="श्री गंगा हेल्पिंग हैंड्स फाउंडेशन की पहलों को दर्शाते मूल क्षेत्रीय वीडियो और सामुदायिक पल।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Stories", labelHi: "कहानियाँ" },
        ]}
      />

      {/* Editorial Video Gallery Band (16:9 Featured + 9:16 Shorts) */}
      <section className="border-b border-ink/12 bg-stone/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16">
          {leadVideo && (
            <Reveal>
              <article className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <FeaturedVideoPlayer
                    videoId={leadVideo.videoId}
                    format={leadVideo.format}
                    title={leadVideo.title}
                    categoryLabel={leadVideo.category}
                  />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-earth">
                      {`${leadVideo.index} // FEATURED VIDEO`}
                    </span>
                    <span className="text-ink/35">/</span>
                    <span className="text-river">{leadVideo.category}</span>
                  </div>

                  <h2 className="type-sub-heading text-2xl sm:text-3xl lg:text-4xl text-ink">
                    {leadVideo.title}
                  </h2>

                  <p className="type-body text-base text-ink/75">
                    {leadVideo.description}
                  </p>

                  <div className="border-t border-ink/15 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 block">
                      RELATED INITIATIVE
                    </span>
                    <Link
                      href={leadVideo.relatedInitiativeHref}
                      className="type-btn inline-flex items-center gap-2 text-ink hover:text-earth transition-colors mt-1"
                    >
                      {leadVideo.relatedInitiative}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {shortVideos.length > 0 && (
            <div className="grid gap-12 lg:grid-cols-2 border-t border-ink/15 pt-14">
              {shortVideos.map((video, idx) => (
                <Reveal key={video.id} delay={idx * 0.1}>
                  <article className="grid gap-6 sm:grid-cols-12 items-center">
                    <div className="sm:col-span-6 w-full max-w-[290px] mx-auto sm:max-w-none">
                      <FeaturedVideoPlayer
                        videoId={video.videoId}
                        format={video.format}
                        title={video.title}
                        categoryLabel="SHORT · 9:16"
                        playLabel="Play Short"
                      />
                    </div>

                    <div className="sm:col-span-6 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                        <span className="text-earth">{video.index}</span>
                        <span className="text-ink/35">/</span>
                        <span className="text-river">{video.category}</span>
                      </div>

                      <h3 className="type-sub-heading text-2xl sm:text-[1.65rem] text-ink">
                        {video.title}
                      </h3>

                      <p className="type-body text-sm sm:text-[15px] text-ink/75 leading-relaxed">
                        {video.description}
                      </p>

                      <div className="border-t border-ink/15 pt-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 block">
                          RELATED INITIATIVE
                        </span>
                        <Link
                          href={video.relatedInitiativeHref}
                          className="type-btn inline-flex items-center gap-1.5 text-ink hover:text-earth transition-colors mt-1"
                        >
                          {video.relatedInitiative}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <StoriesArchiveClient />
        </div>
      </section>
    </>
  );
}

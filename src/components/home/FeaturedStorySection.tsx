"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import {
  communityMomentVideos,
  storiesSectionMeta,
} from "@/data/siteContent";
import { FeaturedVideoPlayer } from "@/components/editorial/FeaturedVideoPlayer";
import { KineticText } from "@/components/motion/KineticText";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function FeaturedStorySection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const sectionRef = useRef<HTMLElement>(null);
  const leadVideoWrapRef = useRef<HTMLDivElement>(null);
  const leadCopyRef = useRef<HTMLDivElement>(null);
  const shortsGridRef = useRef<HTMLDivElement>(null);

  const [leadVideo, ...shortVideos] = communityMomentVideos;

  const lines = isHi
    ? storiesSectionMeta.headlineLinesHi
    : storiesSectionMeta.headlineLines;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (leadVideoWrapRef.current) {
        gsap.fromTo(
          leadVideoWrapRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: leadVideoWrapRef.current,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (leadCopyRef.current) {
        const items = leadCopyRef.current.querySelectorAll("[data-story-stagger]");
        gsap.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: leadCopyRef.current,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (shortsGridRef.current) {
        const cards = shortsGridRef.current.querySelectorAll("[data-short-card]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: shortsGridRef.current,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      className="bg-paper text-ink py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 sm:mb-20">
          <div className="space-y-5">
            <p className="type-meta text-river">
              {isHi
                ? storiesSectionMeta.sectionCodeHi
                : storiesSectionMeta.sectionCode}
            </p>
            <KineticText
              as="h2"
              lines={lines}
              className="type-section-heading text-ink"
              splitWords
            />
          </div>

          <Link
            href="/stories"
            className="type-btn inline-flex items-center gap-2.5 border-b border-ink/30 pb-2 text-ink hover:border-earth hover:text-earth transition-colors self-start lg:self-end"
          >
            {isHi
              ? storiesSectionMeta.archiveLabelHi
              : storiesSectionMeta.archiveLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 01 // Featured 16:9 Documentary Video */}
        {leadVideo && (
          <article className="grid gap-10 lg:grid-cols-12 lg:items-center border-t border-ink/15 pt-12 sm:pt-14 pb-16">
            <div ref={leadVideoWrapRef} className="lg:col-span-7 will-change-transform">
              <FeaturedVideoPlayer
                videoId={leadVideo.videoId}
                format={leadVideo.format}
                title={isHi ? leadVideo.titleHi : leadVideo.title}
                categoryLabel={
                  isHi ? leadVideo.categoryHi : leadVideo.category
                }
                playLabel={isHi ? "वीडियो चलाएं" : "Play Video"}
              />
            </div>

            <div ref={leadCopyRef} className="lg:col-span-5 space-y-5">
              <div
                data-story-stagger
                className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                <span className="text-earth">
                  {`${leadVideo.index} // ${isHi ? "मुख्य वीडियो" : "FEATURED VIDEO"}`}
                </span>
                <span className="text-ink/35">/</span>
                <span className="text-river">
                  {isHi ? leadVideo.categoryHi : leadVideo.category}
                </span>
              </div>

              <h3
                data-story-stagger
                className="type-sub-heading text-2xl sm:text-3xl lg:text-4xl text-ink"
              >
                {isHi ? leadVideo.titleHi : leadVideo.title}
              </h3>

              <p data-story-stagger className="type-body text-base text-ink/75">
                {isHi ? leadVideo.descriptionHi : leadVideo.description}
              </p>

              <div
                data-story-stagger
                className="border-t border-ink/12 pt-4 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 block">
                    {isHi ? "संबंधित पहल" : "RELATED INITIATIVE"}
                  </span>
                  <Link
                    href={leadVideo.relatedInitiativeHref}
                    className="type-btn inline-flex items-center gap-2 text-ink hover:text-earth transition-colors mt-1"
                  >
                    {isHi
                      ? leadVideo.relatedInitiativeHi
                      : leadVideo.relatedInitiative}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 02 & 03 // Editorial 9:16 Vertical Shorts Gallery */}
        {shortVideos.length > 0 && (
          <div
            ref={shortsGridRef}
            className="grid gap-12 lg:grid-cols-2 border-t border-ink/15 pt-14"
          >
            {shortVideos.map((video) => (
              <article
                key={video.id}
                data-short-card
                className="grid gap-6 sm:grid-cols-12 items-center border-b border-ink/12 pb-10 lg:border-b-0 lg:pb-0 will-change-transform"
              >
                <div className="sm:col-span-6 w-full max-w-[290px] mx-auto sm:max-w-none">
                  <FeaturedVideoPlayer
                    videoId={video.videoId}
                    format={video.format}
                    title={isHi ? video.titleHi : video.title}
                    categoryLabel={
                      isHi ? `${video.categoryHi} · शॉर्ट` : "SHORT · 9:16"
                    }
                    playLabel={isHi ? "वीडियो चलाएं" : "Play Short"}
                  />
                </div>

                <div className="sm:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-earth">{video.index}</span>
                    <span className="text-ink/35">/</span>
                    <span className="text-river">
                      {isHi ? video.categoryHi : video.category}
                    </span>
                  </div>

                  <h3 className="type-sub-heading text-2xl sm:text-[1.65rem] text-ink">
                    {isHi ? video.titleHi : video.title}
                  </h3>

                  <p className="type-body text-sm sm:text-[15px] text-ink/75 leading-relaxed">
                    {isHi ? video.descriptionHi : video.description}
                  </p>

                  <div className="border-t border-ink/12 pt-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 block">
                      {isHi ? "संबंधित पहल" : "RELATED INITIATIVE"}
                    </span>
                    <Link
                      href={video.relatedInitiativeHref}
                      className="type-btn inline-flex items-center gap-1.5 text-ink hover:text-earth transition-colors mt-1"
                    >
                      {isHi
                        ? video.relatedInitiativeHi
                        : video.relatedInitiative}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

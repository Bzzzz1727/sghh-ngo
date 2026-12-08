"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import { storiesData } from "@/data/stories";
import { storiesSectionMeta } from "@/data/siteContent";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { KineticText } from "@/components/motion/KineticText";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function FeaturedStorySection() {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leadImageScaleRef = useRef<HTMLDivElement>(null);
  const leadCopyRef = useRef<HTMLDivElement>(null);
  const secondaryGridRef = useRef<HTMLDivElement>(null);

  const lead = storiesData[0];
  const secondary = storiesData.slice(1, 3);

  const lines =
    lang === "hi"
      ? storiesSectionMeta.headlineLinesHi
      : storiesSectionMeta.headlineLines;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Lead story photograph subtle scroll expansion / zoom
      if (leadImageScaleRef.current) {
        gsap.fromTo(
          leadImageScaleRef.current,
          { scale: 1.05 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: leadImageScaleRef.current,
              start: "top 90%",
              end: "bottom 30%",
              scrub: true,
            },
          }
        );
      }

      // Staggered lead copy metadata & title
      if (leadCopyRef.current) {
        const items = leadCopyRef.current.querySelectorAll("[data-story-stagger]");
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: leadCopyRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Secondary stories staggered metadata reveal
      if (secondaryGridRef.current) {
        const metaItems = secondaryGridRef.current.querySelectorAll("[data-secondary-meta]");
        gsap.fromTo(
          metaItems,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: secondaryGridRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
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
              {lang === "hi"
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
            {lang === "hi"
              ? storiesSectionMeta.archiveLabelHi
              : storiesSectionMeta.archiveLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Photography-First Lead Story */}
        <article className="grid gap-10 lg:grid-cols-12 lg:items-center border-t border-ink/15 pt-12 sm:pt-14 pb-16">
          <div className="lg:col-span-7 overflow-hidden">
            <div ref={leadImageScaleRef} className="will-change-transform">
              <Link href={`/stories/${lead.slug}`} className="block">
                <DocumentaryPlate
                  code={lead.plate.code}
                  aspect={lead.plate.aspect}
                  aspectClass="aspect-[16/10]"
                  caption={lead.plate.caption}
                  locationMeta={lead.locationPlaceholder}
                  tone="terracotta"
                  clipDirection="up"
                />
              </Link>
            </div>
          </div>

          <div ref={leadCopyRef} className="lg:col-span-5 space-y-5">
            <div
              data-story-stagger
              className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]"
            >
              <span className="text-earth">{lead.issueNumber}</span>
              <span className="text-ink/35">/</span>
              <span className="text-ink/60">
                {lang === "hi" ? lead.perspectiveHi : lead.perspective}
              </span>
            </div>

            <h3
              data-story-stagger
              className="type-sub-heading text-2xl sm:text-3xl lg:text-4xl text-ink"
            >
              <Link
                href={`/stories/${lead.slug}`}
                className="hover:text-earth transition-colors"
              >
                {lang === "hi" ? lead.titleHi : lead.title}
              </Link>
            </h3>

            <p data-story-stagger className="type-body text-base text-ink/75">
              {lang === "hi" ? lead.excerptHi : lead.excerpt}
            </p>

            <div data-story-stagger className="pt-2">
              <Link
                href={`/stories/${lead.slug}`}
                className="type-btn inline-flex items-center gap-2.5 text-ink hover:text-earth transition-colors"
              >
                {lang === "hi"
                  ? storiesSectionMeta.ctaLabelHi
                  : storiesSectionMeta.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* Two Secondary Photo-Led Dispatches */}
        <div
          ref={secondaryGridRef}
          className="grid gap-12 md:grid-cols-2 border-t border-ink/15 pt-12"
        >
          {secondary.map((story, idx) => (
            <article key={story.slug} className="group space-y-5">
              <Link href={`/stories/${story.slug}`} className="block">
                <DocumentaryPlate
                  code={story.plate.code}
                  aspect={story.plate.aspect}
                  aspectClass="aspect-[16/10]"
                  caption={story.plate.caption}
                  locationMeta={story.locationPlaceholder}
                  tone={story.plate.tone}
                  clipDirection={idx % 2 === 0 ? "up" : "left"}
                />
              </Link>

              <div data-secondary-meta className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-earth">{story.issueNumber}</span>
                  <span className="text-ink/35">/</span>
                  <span className="text-river">
                    {lang === "hi" ? story.perspectiveHi : story.perspective}
                  </span>
                </div>

                <h3 className="type-sub-heading text-xl sm:text-2xl text-ink">
                  <Link
                    href={`/stories/${story.slug}`}
                    className="hover:text-earth transition-colors"
                  >
                    {lang === "hi" ? story.titleHi : story.title}
                  </Link>
                </h3>

                <p className="type-body text-sm text-ink/70">
                  {lang === "hi" ? story.excerptHi : story.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

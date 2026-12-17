"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import {
  aboutContent,
  aboutSectionContent,
  siteIdentity,
} from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function AboutSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const pinSectionRef = useRef<HTMLElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const plate1Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sceneIndexRef = useRef<HTMLSpanElement>(null);

  const lines = isHi
    ? aboutSectionContent.headlineLinesHi
    : aboutSectionContent.headlineLines;

  const paragraphs = isHi
    ? aboutSectionContent.paragraphsHi
    : aboutSectionContent.paragraphs;

  useEffect(() => {
    const section = pinSectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned storytelling crossfade across a single DOM tree
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const scene1 = scene1Ref.current;
        const scene2 = scene2Ref.current;
        const plate1 = plate1Ref.current;
        if (!scene1 || !scene2 || !plate1) return;

        gsap.set(scene2, { opacity: 0, y: 36, pointerEvents: "none" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=145%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleY(${self.progress})`;
              }
              if (sceneIndexRef.current) {
                sceneIndexRef.current.textContent =
                  self.progress > 0.48 ? "02 / 02" : "01 / 02";
              }
              if (scene2) {
                scene2.style.pointerEvents =
                  self.progress > 0.42 ? "auto" : "none";
              }
              if (scene1) {
                scene1.style.pointerEvents =
                  self.progress <= 0.42 ? "auto" : "none";
              }
            },
          },
        });

        tl.to(plate1, { yPercent: -4, scale: 1.03, ease: "none" }, 0)
          .to(
            scene1,
            { opacity: 0, y: -24, duration: 0.2, ease: "power2.inOut" },
            0.3
          )
          .to(
            scene2,
            { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" },
            0.5
          );
      }
    );

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={pinSectionRef}
      className="bg-river-deep text-paper overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-16 lg:min-h-[100svh] lg:flex lg:items-center">
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 lg:items-center w-full">
          {/* Left: Single Narrative Container (cross-fades on desktop scroll, flows naturally on mobile) */}
          <div className="lg:col-span-7 relative lg:min-h-[500px] lg:flex lg:items-center">
            {/* Minimal Vertical Scene Indicator (Desktop only) */}
            <div
              aria-hidden="true"
              className="hidden xl:flex flex-col items-center gap-3 mr-10 self-stretch py-6"
            >
              <span
                ref={sceneIndexRef}
                className="font-mono text-[10px] tracking-[0.16em] text-[#E59D5C]"
              >
                01 / 02
              </span>
              <div className="w-px flex-1 bg-paper/15 relative overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-[#E59D5C] origin-top will-change-transform"
                  style={{ transform: "scaleY(0)" }}
                />
              </div>
            </div>

            <div className="relative w-full space-y-10 motion-safe:lg:space-y-0">
              {/* Scene 01: About the Foundation */}
              <div ref={scene1Ref} className="space-y-6 will-change-transform">
                <p className="type-meta text-[#E59D5C]">
                  {isHi
                    ? aboutSectionContent.sectionCodeHi
                    : aboutSectionContent.sectionCode}
                </p>

                <h2 className="type-section-heading text-paper">
                  {lines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h2>

                <div className="space-y-3.5 type-body text-[15.5px] text-paper/82 max-w-xl leading-relaxed">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-2 border-t border-paper/15 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/65">
                  <span>ID: {siteIdentity.uniqueId}</span>
                  <span>
                    {isHi
                      ? `स्थापना: ${siteIdentity.establishedDateHi}`
                      : `EST. ${siteIdentity.establishedDate}`}
                  </span>
                  <span>
                    {isHi
                      ? siteIdentity.geographicalReachHi
                      : siteIdentity.geographicalReach}
                  </span>
                </div>
              </div>

              {/* Scene 02: Mission, Vision & Guiding Principles */}
              <div
                ref={scene2Ref}
                className="motion-safe:lg:absolute motion-safe:lg:inset-0 flex flex-col justify-center space-y-7 will-change-transform"
              >
                <div className="space-y-3 border-l-2 border-[#E59D5C] pl-5">
                  <p className="type-meta text-[#E59D5C]">
                    {isHi
                      ? aboutSectionContent.missionLabelHi
                      : aboutSectionContent.missionLabel}
                  </p>
                  <p className="type-editorial-quote text-xl sm:text-2xl xl:text-[1.75rem] text-paper max-w-2xl leading-snug">
                    {isHi
                      ? aboutSectionContent.missionStatementHi
                      : aboutSectionContent.missionStatement}
                  </p>
                </div>

                <div className="space-y-3 border-l-2 border-river pl-5">
                  <p className="type-meta text-[#7CC7CF]">
                    {isHi
                      ? aboutSectionContent.visionLabelHi
                      : aboutSectionContent.visionLabel}
                  </p>
                  <p className="type-body text-base xl:text-lg text-paper/85 max-w-2xl">
                    {isHi
                      ? aboutSectionContent.visionStatementHi
                      : aboutSectionContent.visionStatement}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-paper/15 py-4 max-w-xl">
                  {aboutContent.values.map((val) => (
                    <div key={val.index} className="space-y-1">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#E59D5C] block">
                        {val.index}
                      </span>
                      <span className="font-display font-semibold text-sm sm:text-base text-paper block">
                        {isHi ? val.titleHi : val.title}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-7 pt-1">
                  <Link
                    href={aboutSectionContent.ctaHref}
                    className="type-btn inline-flex items-center gap-3 border-b border-paper/45 pb-2 text-paper transition-colors hover:border-[#E59D5C] hover:text-[#E59D5C]"
                  >
                    {isHi
                      ? aboutSectionContent.ctaLabelHi
                      : aboutSectionContent.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/mission-vision"
                    className="type-btn inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-[#E59D5C]"
                  >
                    {isHi ? "मिशन एवं दृष्टि" : "Mission & Vision"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Foundation Dossier Panel */}
          <div className="lg:col-span-5">
            <div
              ref={plate1Ref}
              className="border-t lg:border-t-0 lg:border-l border-paper/15 pt-8 lg:pt-0 lg:pl-10 space-y-8 will-change-transform"
            >
              <div className="space-y-3">
                <p className="type-meta text-[#E59D5C]">
                  {isHi
                    ? aboutSectionContent.plate.codeHi
                    : aboutSectionContent.plate.code}
                </p>
                <blockquote className="type-editorial-quote text-2xl sm:text-[1.65rem] leading-snug text-paper">
                  {isHi
                    ? `“${aboutSectionContent.plate.captionHi}”`
                    : `“${aboutSectionContent.plate.caption}”`}
                </blockquote>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/15 pt-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                    {isHi ? "संस्था" : "Organisation"}
                  </dt>
                  <dd className="mt-1 text-sm text-paper/90">
                    {isHi ? "SGHHF" : siteIdentity.shortName}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                    {isHi ? "पंजीकरण पहचान" : "Unique ID"}
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-paper/90">
                    {siteIdentity.uniqueId}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                    {isHi ? "स्थापना तिथि" : "Established"}
                  </dt>
                  <dd className="mt-1 text-sm text-paper/90">
                    {isHi
                      ? siteIdentity.establishedDateHi
                      : siteIdentity.establishedDate}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                    {isHi ? "कार्यक्षेत्र" : "Reach"}
                  </dt>
                  <dd className="mt-1 text-sm text-paper/90">
                    {isHi
                      ? siteIdentity.geographicalReachHi
                      : siteIdentity.geographicalReach}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

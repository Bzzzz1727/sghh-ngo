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
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function AboutSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const pinSectionRef = useRef<HTMLElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const plate1Ref = useRef<HTMLDivElement>(null);
  const plate2Ref = useRef<HTMLDivElement>(null);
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

    // Desktop: Pinned documentary storytelling sequence
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const scene1 = scene1Ref.current;
        const scene2 = scene2Ref.current;
        const plate1 = plate1Ref.current;
        const plate2 = plate2Ref.current;
        if (!scene1 || !scene2 || !plate1 || !plate2) return;

        // Initial scene states
        gsap.set(scene2, { opacity: 0, y: 36, pointerEvents: "none" });
        gsap.set(plate2, { clipPath: "inset(100% 0% 0% 0%)" });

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

        tl.to(plate1, { yPercent: -5, scale: 1.05, ease: "none" }, 0)
          .to(
            scene1,
            { opacity: 0, y: -24, duration: 0.2, ease: "power2.inOut" },
            0.3
          )
          .to(
            plate1,
            { opacity: 0, duration: 0.22, ease: "power2.inOut" },
            0.34
          )
          .to(
            plate2,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.34,
              ease: "power3.inOut",
            },
            0.34
          )
          .to(
            scene2,
            { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" },
            0.52
          )
          .to(plate2, { scale: 1.04, ease: "none", duration: 0.25 }, 0.72);
      }
    );

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={pinSectionRef}
      className="bg-river-deep text-paper overflow-x-clip"
    >
      {/* DESKTOP PINNED DOCUMENTARY STAGE */}
      <div className="hidden lg:flex min-h-[100svh] items-center">
        <div className="mx-auto w-full max-w-7xl px-8 lg:px-12 py-16">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Left: Narrative Scenes + Minimal Scene Meter */}
            <div className="lg:col-span-7 relative min-h-[500px] flex items-center">
              {/* Minimal Vertical Scene Indicator */}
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

              <div className="relative w-full">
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
                  className="absolute inset-0 flex flex-col justify-center space-y-7 will-change-transform"
                >
                  <div className="space-y-3 border-l-2 border-[#E59D5C] pl-5">
                    <p className="type-meta text-[#E59D5C]">
                      {isHi
                        ? aboutSectionContent.missionLabelHi
                        : aboutSectionContent.missionLabel}
                    </p>
                    <p className="type-editorial-quote text-2xl xl:text-[1.75rem] text-paper max-w-2xl leading-snug">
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
                        <span className="font-display font-semibold text-base text-paper block">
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

            {/* Right: Layered Parallax Portraits with Scene Cross-Wipe */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden">
                <div ref={plate1Ref} className="will-change-transform">
                  <DocumentaryPlate
                    code={
                      isHi
                        ? aboutSectionContent.plate.codeHi
                        : aboutSectionContent.plate.code
                    }
                    aspect={
                      isHi
                        ? aboutSectionContent.plate.aspectHi
                        : aboutSectionContent.plate.aspect
                    }
                    aspectClass="aspect-[4/5]"
                    caption={
                      isHi
                        ? aboutSectionContent.plate.captionHi
                        : aboutSectionContent.plate.caption
                    }
                    locationMeta={
                      isHi
                        ? aboutSectionContent.plate.locationMetaHi
                        : aboutSectionContent.plate.locationMeta
                    }
                    tone="river"
                    captionTone="light"
                    clipReveal={false}
                  />
                </div>

                <div
                  ref={plate2Ref}
                  className="absolute inset-0 bg-river-deep will-change-transform"
                >
                  <DocumentaryPlate
                    code={
                      isHi
                        ? "मार्गदर्शक सिद्धांत // SGHHF"
                        : "GUIDING PRINCIPLES // SGHHF"
                    }
                    aspect={
                      isHi
                        ? "शिक्षा · सशक्तिकरण · जागरूकता"
                        : "Educate · Empower · Awareness"
                    }
                    aspectClass="aspect-[4/5]"
                    caption={
                      isHi
                        ? "सार्थक बदलाव एक छोटे से सहयोग, आवाज़ उठाने और समुदायों के साथ खड़े होने से शुरू होता है।"
                        : "Change begins with a little help, a voice raised, and communities standing together."
                    }
                    locationMeta={
                      isHi
                        ? aboutSectionContent.plate.locationMetaHi
                        : aboutSectionContent.plate.locationMeta
                    }
                    tone="terracotta"
                    captionTone="light"
                    clipReveal={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET CLEAN FLOW (No Pinned Scroll Trap) */}
      <div className="lg:hidden py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="space-y-5">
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
            <div className="space-y-4 type-body text-base text-paper/82 max-w-xl">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="pt-2 border-t border-paper/15 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/65">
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

          <DocumentaryPlate
            code={
              isHi
                ? aboutSectionContent.plate.codeHi
                : aboutSectionContent.plate.code
            }
            aspect={
              isHi
                ? aboutSectionContent.plate.aspectHi
                : aboutSectionContent.plate.aspect
            }
            aspectClass="aspect-[4/5]"
            caption={
              isHi
                ? aboutSectionContent.plate.captionHi
                : aboutSectionContent.plate.caption
            }
            locationMeta={
              isHi
                ? aboutSectionContent.plate.locationMetaHi
                : aboutSectionContent.plate.locationMeta
            }
            tone="river"
            captionTone="light"
          />

          <div className="space-y-6">
            <div className="border-l-2 border-[#E59D5C] pl-5 py-1 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E59D5C]">
                {isHi
                  ? aboutSectionContent.missionLabelHi
                  : aboutSectionContent.missionLabel}
              </p>
              <p className="type-body text-base text-paper/90">
                {isHi
                  ? aboutSectionContent.missionStatementHi
                  : aboutSectionContent.missionStatement}
              </p>
            </div>

            <div className="border-l-2 border-river pl-5 py-1 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7CC7CF]">
                {isHi
                  ? aboutSectionContent.visionLabelHi
                  : aboutSectionContent.visionLabel}
              </p>
              <p className="type-body text-base text-paper/85">
                {isHi
                  ? aboutSectionContent.visionStatementHi
                  : aboutSectionContent.visionStatement}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-y border-paper/15 py-4">
              {aboutContent.values.map((val) => (
                <div key={val.index} className="space-y-1">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#E59D5C] block">
                    {val.index}
                  </span>
                  <span className="font-display font-semibold text-sm sm:text-base text-paper block">
                    {isHi ? val.titleHi : val.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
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
    </section>
  );
}

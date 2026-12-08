"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { aboutSectionContent, siteIdentity } from "@/data/siteContent";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function AboutSection() {
  const { lang } = useLanguage();
  const pinSectionRef = useRef<HTMLElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const plate1Ref = useRef<HTMLDivElement>(null);
  const plate2Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sceneIndexRef = useRef<HTMLSpanElement>(null);

  const lines =
    lang === "hi"
      ? aboutSectionContent.headlineLinesHi
      : aboutSectionContent.headlineLines;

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

        // Subtle continuous parallax on portraits
        tl.to(plate1, { yPercent: -5, scale: 1.05, ease: "none" }, 0)
          // Fade & lift Scene 1 completely out before Scene 2 enters
          .to(
            scene1,
            { opacity: 0, y: -24, duration: 0.2, ease: "power2.inOut" },
            0.3
          )
          // Fade Plate 1 out cleanly as Plate 2 wipes in so captions never overlap
          .to(
            plate1,
            { opacity: 0, duration: 0.22, ease: "power2.inOut" },
            0.34
          )
          // Reveal second documentary frame via clip-path curtain
          .to(
            plate2,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.34,
              ease: "power3.inOut",
            },
            0.34
          )
          // Bring Mission & Ethos Scene 2 into focus cleanly after Scene 1 clears
          .to(
            scene2,
            { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" },
            0.52
          )
          // Gentle depth drift on second portrait as section prepares to release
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
        <div className="mx-auto w-full max-w-7xl px-8 lg:px-12 py-20">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Left: Narrative Scenes + Minimal Scene Meter */}
            <div className="lg:col-span-7 relative min-h-[430px] flex items-center">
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
                {/* Scene 01: Introduction & Ethos */}
                <div ref={scene1Ref} className="space-y-8 will-change-transform">
                  <p className="type-meta text-[#E59D5C]">
                    {lang === "hi"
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

                  <p className="type-body text-lg text-paper/80 max-w-xl">
                    {lang === "hi"
                      ? aboutSectionContent.introCopyHi
                      : aboutSectionContent.introCopy}
                  </p>
                </div>

                {/* Scene 02: Mission Statement & Full About CTA */}
                <div
                  ref={scene2Ref}
                  className="absolute inset-0 flex flex-col justify-center space-y-8 will-change-transform"
                >
                  <p className="type-meta text-[#E59D5C]">
                    {lang === "hi"
                      ? aboutSectionContent.missionLabelHi
                      : aboutSectionContent.missionLabel}
                  </p>

                  <blockquote className="type-editorial-quote text-3xl xl:text-4xl text-paper max-w-2xl leading-snug">
                    {lang === "hi"
                      ? aboutSectionContent.missionStatementHi
                      : aboutSectionContent.missionStatement}
                  </blockquote>

                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
                    {lang === "hi"
                      ? siteIdentity.hindi.tagline
                      : siteIdentity.tagline}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={aboutSectionContent.ctaHref}
                      className="type-btn inline-flex items-center gap-3 border-b border-paper/45 pb-2 text-paper transition-colors hover:border-[#E59D5C] hover:text-[#E59D5C]"
                    >
                      {lang === "hi"
                        ? aboutSectionContent.ctaLabelHi
                        : aboutSectionContent.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                    code={aboutSectionContent.plate.code}
                    aspect={aboutSectionContent.plate.aspect}
                    aspectClass="aspect-[4/5]"
                    caption={aboutSectionContent.plate.caption}
                    locationMeta={aboutSectionContent.plate.locationMeta}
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
                    code="PLATE 02B / COMMUNITY STEWARDSHIP"
                    aspect="4:5 Documentary Frame"
                    aspectClass="aspect-[4/5]"
                    caption="[PHOTOGRAPH PLACEHOLDER: Secondary field scene highlighting volunteer solidarity and community presence.]"
                    locationMeta={aboutSectionContent.plate.locationMeta}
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
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="space-y-6">
            <p className="type-meta text-[#E59D5C]">
              {lang === "hi"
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
            <p className="type-body text-base text-paper/80 max-w-xl">
              {lang === "hi"
                ? aboutSectionContent.introCopyHi
                : aboutSectionContent.introCopy}
            </p>
          </div>

          <DocumentaryPlate
            code={aboutSectionContent.plate.code}
            aspect={aboutSectionContent.plate.aspect}
            aspectClass="aspect-[4/5]"
            caption={aboutSectionContent.plate.caption}
            locationMeta={aboutSectionContent.plate.locationMeta}
            tone="river"
            captionTone="light"
          />

          <div className="border-l-2 border-[#E59D5C] pl-5 py-1 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E59D5C]">
              {lang === "hi"
                ? aboutSectionContent.missionLabelHi
                : aboutSectionContent.missionLabel}
            </p>
            <p className="type-body text-base text-paper/90">
              {lang === "hi"
                ? aboutSectionContent.missionStatementHi
                : aboutSectionContent.missionStatement}
            </p>
          </div>

          <div>
            <Link
              href={aboutSectionContent.ctaHref}
              className="type-btn inline-flex items-center gap-3 border-b border-paper/45 pb-2 text-paper transition-colors hover:border-[#E59D5C] hover:text-[#E59D5C]"
            >
              {lang === "hi"
                ? aboutSectionContent.ctaLabelHi
                : aboutSectionContent.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

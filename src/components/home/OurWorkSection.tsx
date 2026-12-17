"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { gsap, EASE_EDITORIAL } from "@/lib/gsap";
import { ourWorkSectionData } from "@/data/siteContent";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { KineticText } from "@/components/motion/KineticText";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function OurWorkSection() {
  const { lang } = useLanguage();
  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const indexLabelRef = useRef<HTMLSpanElement>(null);

  const lines =
    lang === "hi"
      ? ourWorkSectionData.headlineLinesHi
      : ourWorkSectionData.headlineLines;

  const totalCount = ourWorkSectionData.initiatives.length;

  useEffect(() => {
    const wrapper = desktopSectionRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const mm = gsap.matchMedia();

    // Desktop: Natural vertical-to-horizontal scroll choreography
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - wrapper.clientWidth + 96);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (indexLabelRef.current) {
                const activeIdx = Math.min(
                  totalCount,
                  Math.max(1, Math.round(self.progress * (totalCount - 1)) + 1)
                );
                indexLabelRef.current.textContent = `0${activeIdx} / 0${totalCount}`;
              }
            },
          },
        });

        // Animate clip-path reveals for panels 2..4 as they slide into viewport
        const cards = track.querySelectorAll<HTMLElement>("[data-h-panel]");
        cards.forEach((card, index) => {
          const media = card.querySelector<HTMLElement>("[data-h-media]");
          const copy = card.querySelectorAll<HTMLElement>("[data-h-copy]");

          if (index === 0) return;

          if (media) {
            gsap.fromTo(
              media,
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.9,
                ease: EASE_EDITORIAL,
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontalTween,
                  start: "left 88%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }

          if (copy.length) {
            gsap.fromTo(
              copy,
              { opacity: 0, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontalTween,
                  start: "left 80%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        });
      }
    );

    return () => mm.revert();
  }, [lang, totalCount]);

  return (
    <section className="bg-stone text-ink border-b border-ink/10 overflow-x-clip">
      {/* DESKTOP HORIZONTAL SCROLL EXPERIENCE */}
      <div
        ref={desktopSectionRef}
        className="hidden lg:flex min-h-[100svh] flex-col justify-center py-16"
      >
        {/* Pinned Stage Header + Minimal Scroll Progress Bar */}
        <div className="mx-auto w-full max-w-7xl px-8 lg:px-12 mb-10 flex items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="type-meta text-river">
              {lang === "hi"
                ? ourWorkSectionData.sectionCodeHi
                : ourWorkSectionData.sectionCode}
            </p>
            <KineticText
              as="h2"
              lines={lines}
              className="type-section-heading text-ink"
              splitWords
            />
          </div>

          <div className="flex flex-col items-end gap-3 w-64 shrink-0 pb-1">
            <div className="flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="text-ink/55">
                {lang === "hi" ? "पहल क्रम" : "INITIATIVES"}
              </span>
              <span ref={indexLabelRef} className="text-earth font-medium">
                01 / 0{totalCount}
              </span>
            </div>
            <div className="h-[2px] w-full bg-ink/12 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-earth will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Moving Track */}
        <div className="w-full overflow-visible pl-8 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
          <div
            ref={trackRef}
            className="flex items-stretch gap-12 xl:gap-16 will-change-transform pr-24"
          >
            {ourWorkSectionData.initiatives.map((item) => (
              <article
                key={item.id}
                data-h-panel
                className="group w-[74vw] xl:w-[62vw] shrink-0 grid grid-cols-12 gap-8 items-center border-t border-ink/15 pt-8"
              >
                {/* Large Documentary Plate */}
                <div data-h-media className="col-span-7 overflow-hidden">
                  <Link href={item.href} className="block">
                    <DocumentaryPlate
                      code={item.plateCode}
                      aspect={lang === "hi" ? "सामुदायिक पहल" : "Community Initiative"}
                      aspectClass="aspect-[16/10]"
                      imageSrc={item.imageSrc}
                      imageAlt={item.imageAlt}
                      imageFit={item.imageFit}
                      caption={
                        lang === "hi" && item.imageCaptionHi
                          ? item.imageCaptionHi
                          : item.imageCaption
                      }
                      locationMeta={lang === "hi" ? item.locationHi : item.location}
                      tone={item.tone}
                      hideCaption
                      clipReveal={false}
                    />
                  </Link>
                </div>

                {/* Editorial Details */}
                <div className="col-span-5 space-y-5 pr-4">
                  <div
                    data-h-copy
                    className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-[0.16em]"
                  >
                    <span className="text-earth">
                      {`${item.number} // COMMUNITY INITIATIVE`}
                    </span>
                    {(lang === "hi" ? item.locationHi : item.location) && (
                      <span className="inline-flex items-center gap-1.5 text-ink/60">
                        <MapPin className="h-3.5 w-3.5 text-river" aria-hidden="true" />
                        {lang === "hi" ? item.locationHi : item.location}
                      </span>
                    )}
                  </div>

                  <h3
                    data-h-copy
                    className="type-sub-heading text-3xl xl:text-4xl text-ink group-hover:text-earth transition-colors"
                  >
                    <Link href={item.href}>
                      {lang === "hi" ? item.titleHi : item.title}
                    </Link>
                  </h3>

                  <p
                    data-h-copy
                    className="type-body text-base text-ink/75"
                  >
                    {lang === "hi" ? item.descriptionHi : item.description}
                  </p>

                  <div data-h-copy className="pt-2">
                    <Link
                      href={item.href}
                      className="type-btn inline-flex items-center gap-2 text-ink hover:text-earth transition-colors"
                    >
                      {lang === "hi" ? "विवरण देखें" : "View Initiative"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET TOUCH-FRIENDLY HORIZONTAL SLIDER */}
      <div className="lg:hidden py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-3">
              <p className="type-meta text-river">
                {lang === "hi"
                  ? ourWorkSectionData.sectionCodeHi
                  : ourWorkSectionData.sectionCode}
              </p>
              <h2 className="type-section-heading text-ink">
                {lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
              {lang === "hi" ? "स्वाइप करें →" : "SWIPE INITIATIVES →"}
            </span>
          </div>

          <div
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 sm:-mx-8 sm:px-8"
            style={{ scrollbarWidth: "none" }}
          >
            {ourWorkSectionData.initiatives.map((item) => (
              <article
                key={item.id}
                className="w-[84vw] sm:w-[68vw] shrink-0 snap-center space-y-5 border-t border-ink/15 pt-6"
              >
                <Link href={item.href} className="block">
                  <DocumentaryPlate
                    code={item.plateCode}
                    aspect={lang === "hi" ? "सामुदायिक पहल" : "Community Initiative"}
                    aspectClass="aspect-[16/10]"
                    imageSrc={item.imageSrc}
                    imageAlt={item.imageAlt}
                    imageFit={item.imageFit}
                    caption={
                      lang === "hi" && item.imageCaptionHi
                        ? item.imageCaptionHi
                        : item.imageCaption
                    }
                    locationMeta={lang === "hi" ? item.locationHi : item.location}
                    tone={item.tone}
                    hideCaption
                    clipReveal={false}
                  />
                </Link>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.16em]">
                    <span className="text-earth">
                      {`${item.number} // COMMUNITY INITIATIVE`}
                    </span>
                    {(lang === "hi" ? item.locationHi : item.location) && (
                      <span className="inline-flex items-center gap-1 text-ink/60">
                        <MapPin className="h-3 w-3 text-river" aria-hidden="true" />
                        {lang === "hi" ? item.locationHi : item.location}
                      </span>
                    )}
                  </div>
                  <h3 className="type-sub-heading text-2xl text-ink">
                    <Link href={item.href}>
                      {lang === "hi" ? item.titleHi : item.title}
                    </Link>
                  </h3>
                  <p className="type-body text-sm text-ink/75">
                    {lang === "hi" ? item.descriptionHi : item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="type-btn inline-flex items-center gap-2 text-ink hover:text-earth pt-1"
                  >
                    {lang === "hi" ? "विवरण देखें" : "View Initiative"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

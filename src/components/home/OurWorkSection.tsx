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

        // Animate clip-path reveals for panels 2..N as they slide into viewport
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
      <div
        ref={desktopSectionRef}
        className="py-20 sm:py-24 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center lg:py-16"
      >
        {/* Single Responsive Header */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 mb-8 lg:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 lg:gap-8">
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

          <span className="lg:hidden font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            {lang === "hi" ? "स्वाइप करें →" : "SWIPE INITIATIVES →"}
          </span>

          <div className="hidden lg:flex flex-col items-end gap-3 w-64 shrink-0 pb-1">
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

        {/* Single Horizontal Track (Touch-swipe on mobile/tablet, GSAP scroll-driven on desktop) */}
        <div className="w-full overflow-hidden lg:overflow-visible px-5 sm:px-8 lg:px-0 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
          <div
            ref={trackRef}
            className="flex gap-6 lg:gap-12 xl:gap-16 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 lg:pr-24 will-change-transform"
            style={{ scrollbarWidth: "none" }}
          >
            {ourWorkSectionData.initiatives.map((item) => (
              <article
                key={item.id}
                data-h-panel
                className="group w-[84vw] sm:w-[68vw] lg:w-[74vw] xl:w-[62vw] shrink-0 snap-center lg:snap-none flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:gap-8 lg:items-center border-t border-ink/15 pt-6 lg:pt-8"
              >
                <div data-h-media className="lg:col-span-7 overflow-hidden">
                  {item.imageSrc ? (
                    <Link href={item.href} className="block">
                      <DocumentaryPlate
                        code={item.plateCode}
                        aspect={
                          lang === "hi" ? "सामुदायिक पहल" : "Community Initiative"
                        }
                        aspectClass="aspect-[16/10]"
                        imageSrc={item.imageSrc}
                        imageAlt={item.imageAlt}
                        imageFit={item.imageFit}
                        caption={
                          lang === "hi" && item.imageCaptionHi
                            ? item.imageCaptionHi
                            : item.imageCaption
                        }
                        locationMeta={
                          lang === "hi" ? item.locationHi : item.location
                        }
                        tone={item.tone}
                        hideCaption
                        clipReveal={false}
                      />
                    </Link>
                  ) : (
                    <Link
                      href={item.href}
                      className="block border border-ink/15 bg-paper p-8 sm:p-10 lg:p-12 transition-colors hover:border-earth/50"
                    >
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-river">
                            {item.plateCode}
                          </span>
                          {(lang === "hi" ? item.locationHi : item.location) && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">
                              {lang === "hi" ? item.locationHi : item.location}
                            </span>
                          )}
                        </div>
                        <p className="type-editorial-quote text-2xl sm:text-3xl leading-snug text-ink">
                          {lang === "hi" && item.imageCaptionHi
                            ? item.imageCaptionHi
                            : item.imageCaption}
                        </p>
                        <div className="border-t border-ink/12 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
                          {lang === "hi"
                            ? "सामुदायिक पहल · श्री गंगा हेल्पिंग हैंड्स फाउंडेशन"
                            : "Community Initiative · Shree Ganga Helping Hands Foundation"}
                        </div>
                      </div>
                    </Link>
                  )}
                </div>

                <div className="lg:col-span-5 space-y-3 lg:space-y-5 lg:pr-4">
                  <div
                    data-h-copy
                    className="flex flex-wrap items-center gap-x-3 lg:gap-x-4 gap-y-1 font-mono text-xs tracking-[0.16em]"
                  >
                    <span className="text-earth">
                      {`${item.number} // COMMUNITY INITIATIVE`}
                    </span>
                    {(lang === "hi" ? item.locationHi : item.location) && (
                      <span className="inline-flex items-center gap-1.5 text-ink/65">
                        <MapPin
                          className="h-3.5 w-3.5 text-river"
                          aria-hidden="true"
                        />
                        {lang === "hi" ? item.locationHi : item.location}
                      </span>
                    )}
                  </div>

                  <h3
                    data-h-copy
                    className="type-sub-heading text-2xl sm:text-3xl lg:text-4xl text-ink"
                  >
                    <Link
                      href={item.href}
                      className="hover:text-earth transition-colors"
                    >
                      {lang === "hi" ? item.titleHi : item.title}
                    </Link>
                  </h3>

                  <p
                    data-h-copy
                    className="type-body text-sm lg:text-base text-ink/75 max-w-md"
                  >
                    {lang === "hi" ? item.descriptionHi : item.description}
                  </p>

                  <div data-h-copy className="pt-1 lg:pt-2">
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
    </section>
  );
}

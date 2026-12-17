"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import { heroContent, siteIdentity } from "@/data/siteContent";
import { KineticText } from "@/components/motion/KineticText";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function HeroSection() {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const mediaParallaxRef = useRef<HTMLDivElement>(null);

  const lines =
    lang === "hi" ? heroContent.headlineLinesHi : heroContent.headlineLines;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Opening sequence: swift, non-blocking editorial entrance
      const introTl = gsap.timeline({ delay: 0.05 });

      if (eyebrowRef.current) {
        introTl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: EASE_CINEMATIC }
        );
      }

      if (supportRef.current) {
        introTl.fromTo(
          supportRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, ease: EASE_CINEMATIC },
          0.32
        );
      }

      if (ctaWrapRef.current) {
        const ctas = ctaWrapRef.current.querySelectorAll("a");
        introTl.fromTo(
          ctas,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: EASE_CINEMATIC,
          },
          0.42
        );
      }

      if (scrollIndicatorRef.current) {
        introTl.fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          0.55
        );

        const arrow = scrollIndicatorRef.current.querySelector("[data-scroll-arrow]");
        if (arrow) {
          gsap.to(arrow, {
            y: 5,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }

      // Scroll-scrubbed depth: subtle photograph zoom & layered headline drift
      if (mediaParallaxRef.current) {
        gsap.fromTo(
          mediaParallaxRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.06,
            yPercent: -3,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (headlineWrapRef.current) {
        gsap.to(headlineWrapRef.current, {
          y: 28,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      className="bg-paper text-ink pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 border-b border-ink/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Eyebrow & Scroll Cue */}
        <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4">
          <p ref={eyebrowRef} className="type-meta text-ink/60">
            {lang === "hi" ? heroContent.eyebrowHi : heroContent.eyebrow}
          </p>

          <div
            ref={scrollIndicatorRef}
            className="hidden sm:inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-river"
          >
            <span>{lang === "hi" ? "स्क्रॉल करें" : "SCROLL TO EXPLORE"}</span>
            <ArrowDown
              data-scroll-arrow
              className="h-3.5 w-3.5 text-earth"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Kinetic Word-by-Word Oversized Headline */}
        <div ref={headlineWrapRef} className="will-change-transform">
          <KineticText
            as="h1"
            lines={lines}
            highlightLineIndex={1}
            highlightColorClass="text-earth"
            className="type-hero text-ink max-w-6xl"
            immediate
            splitWords
            delay={0.08}
          />
        </div>

        {/* Supporting Sentence & Staggered CTAs */}
        <div className="mt-10 sm:mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p
            ref={supportRef}
            className="lg:col-span-6 type-lead text-base sm:text-xl text-ink/80 max-w-xl"
          >
            {lang === "hi"
              ? heroContent.supportingCopyHi
              : heroContent.supportingCopy}
          </p>

          <div
            ref={ctaWrapRef}
            className="lg:col-span-6 flex flex-wrap items-center gap-4 lg:justify-end"
          >
            <Link
              href={heroContent.primaryCta.href}
              className="type-btn inline-flex items-center gap-2.5 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ink"
            >
              {lang === "hi"
                ? heroContent.primaryCta.labelHi
                : heroContent.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={heroContent.secondaryCta.href}
              className="type-btn inline-flex items-center gap-2.5 border border-ink/30 px-7 py-4 text-ink transition-colors hover:border-earth hover:text-earth"
            >
              {lang === "hi"
                ? heroContent.secondaryCta.labelHi
                : heroContent.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Editorial Foundation Summary Strip */}
        <div
          ref={mediaParallaxRef}
          className="mt-14 sm:mt-20 border-t border-ink/15 pt-8 grid gap-8 md:grid-cols-3 will-change-transform"
        >
          <div className="space-y-2 border-b md:border-b-0 md:border-r border-ink/12 pb-6 md:pb-0 md:pr-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-earth">
              {lang === "hi" ? "01 // स्थापना" : "01 // ESTABLISHED"}
            </p>
            <p className="type-sub-heading text-xl text-ink">
              {lang === "hi"
                ? siteIdentity.establishedDateHi
                : siteIdentity.establishedDate}
            </p>
            <p className="font-mono text-[11px] text-ink/60">
              ID: {siteIdentity.uniqueId}
            </p>
          </div>

          <div className="space-y-2 border-b md:border-b-0 md:border-r border-ink/12 pb-6 md:pb-0 md:pr-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-earth">
              {lang === "hi" ? "02 // मूल सिद्धांत" : "02 // GUIDING PRINCIPLES"}
            </p>
            <p className="type-sub-heading text-xl text-ink">
              {lang === "hi"
                ? "शिक्षा · सशक्तिकरण · जागरूकता"
                : "Educate · Empower · Create Awareness"}
            </p>
            <p className="text-xs text-ink/65">
              {lang === "hi"
                ? "सार्थक कार्य और सामुदायिक सहभागिता"
                : "Meaningful action and community participation"}
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-earth">
              {lang === "hi" ? "03 // कार्यक्षेत्र" : "03 // REACH"}
            </p>
            <p className="type-sub-heading text-xl text-ink">
              {lang === "hi"
                ? siteIdentity.geographicalReachHi
                : siteIdentity.geographicalReach}
            </p>
            <p className="text-xs text-ink/65">
              {lang === "hi"
                ? heroContent.plate.locationMetaHi
                : heroContent.plate.locationMeta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

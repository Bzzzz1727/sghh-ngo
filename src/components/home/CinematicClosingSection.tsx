"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cinematicClosingContent } from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface CinematicClosingSectionProps {
  /** Optional authentic SGHHF documentary photograph path in /public/images/ */
  imageSrc?: string;
  imageAlt?: string;
}

export function CinematicClosingSection({
  imageSrc,
  imageAlt = "Community members and volunteers with Shree Ganga Helping Hands Foundation",
}: CinematicClosingSectionProps) {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [ctaInteractive, setCtaInteractive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const active = latest >= 0.54 && latest < 0.96;
    if (active !== ctaInteractive) {
      setCtaInteractive(active);
    }
  });

  // Scroll-driven background zoom & subtle depth drift (simplified on mobile)
  const bgScale = useTransform(
    smoothProgress,
    [0, 1],
    [1, isMobile ? 1.06 : 1.14]
  );
  const bgY = useTransform(
    smoothProgress,
    [0, 1],
    ["0%", isMobile ? "-2%" : "-4.5%"]
  );
  const overlayDarkness = useTransform(smoothProgress, [0, 0.55, 0.85], [0.42, 0.58, 0.68]);

  // Phase 1: Progressive line-by-line editorial statement ("CHANGE BEGINS / WHEN WE / CARE.")
  const line1Opacity = useTransform(smoothProgress, [0.03, 0.15], [0, 1]);
  const line1Y = useTransform(smoothProgress, [0.03, 0.15], [26, 0]);

  const line2Opacity = useTransform(smoothProgress, [0.13, 0.25], [0, 1]);
  const line2Y = useTransform(smoothProgress, [0.13, 0.25], [26, 0]);

  const line3Opacity = useTransform(smoothProgress, [0.23, 0.35], [0, 1]);
  const line3Y = useTransform(smoothProgress, [0.23, 0.35], [26, 0]);

  const supportOpacity = useTransform(smoothProgress, [0.34, 0.46], [0, 1]);
  const supportY = useTransform(smoothProgress, [0.34, 0.46], [18, 0]);

  const phase1GroupOpacity = useTransform(smoothProgress, [0.5, 0.6], [1, 0]);
  const phase1GroupY = useTransform(smoothProgress, [0.5, 0.6], [0, -24]);

  // Phase 2: Final CTA ("BE PART OF THE CHANGE." + Support Our Work & Get Involved)
  const phase2Opacity = useTransform(
    smoothProgress,
    [0.56, 0.68, 0.87, 0.96],
    [0, 1, 1, 0]
  );
  const phase2Y = useTransform(smoothProgress, [0.56, 0.68], [24, 0]);

  // Phase 3: Seamless dissolve into SiteFooter's Stone background (#F0E8D9)
  const footerTransitionOpacity = useTransform(smoothProgress, [0.85, 1], [0, 1]);
  const plateMetaOpacity = useTransform(smoothProgress, [0, 0.78, 0.9], [0.65, 0.65, 0]);

  const statementLines =
    lang === "hi"
      ? cinematicClosingContent.statementLinesHi
      : cinematicClosingContent.statementLines;

  // Accessible static fallback for prefers-reduced-motion
  if (prefersReduced) {
    return (
      <section
        aria-label="Closing foundation statement"
        className="relative bg-river-deep text-paper"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-24 sm:py-32 space-y-12">
          <p className="type-meta text-[#E59D5C]">
            {cinematicClosingContent.plateCode}
          </p>

          <h2 className="type-hero text-paper max-w-5xl">
            {statementLines.map((line, i) => (
              <span
                key={i}
                className={`block ${i === 2 ? "text-[#E59D5C]" : ""}`}
              >
                {line}
              </span>
            ))}
          </h2>

          <p className="type-lead text-lg sm:text-xl text-paper/85 max-w-2xl">
            {lang === "hi"
              ? cinematicClosingContent.supportingCopyHi
              : cinematicClosingContent.supportingCopy}
          </p>

          <div className="border-t border-paper/15 pt-10 space-y-6">
            <h3 className="type-section-heading text-paper">
              {lang === "hi"
                ? cinematicClosingContent.finalHeadlineHi
                : cinematicClosingContent.finalHeadline}
            </h3>

            <div className="flex flex-wrap gap-4">
              <Link
                href={cinematicClosingContent.primaryCta.href}
                className="type-btn inline-flex items-center gap-2.5 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ochre"
              >
                {lang === "hi"
                  ? cinematicClosingContent.primaryCta.labelHi
                  : cinematicClosingContent.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={cinematicClosingContent.secondaryCta.href}
                className="type-btn inline-flex items-center gap-2.5 border border-paper/45 px-7 py-4 text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                {lang === "hi"
                  ? cinematicClosingContent.secondaryCta.labelHi
                  : cinematicClosingContent.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Smooth tone bridge into Stone footer */}
        <div
          aria-hidden="true"
          className="h-24 w-full bg-gradient-to-b from-river-deep to-stone"
        />
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Closing foundation statement"
      className="relative h-[195vh] md:h-[260vh] bg-[#0F1B1C] text-paper"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Documentary Visual Layer (Zoom + Depth Shift) */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute -inset-6 will-change-transform"
          aria-hidden="true"
        >
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            /* Minimalist atmospheric documentary matte grounded in SGHHF's Deep River Slate & Saffron Ochre */
            <div className="relative h-full w-full bg-[#111D1E]">
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 80% 60% at 50% 62%, rgba(47, 126, 134, 0.28) 0%, rgba(24, 41, 43, 0.55) 48%, rgba(12, 20, 21, 0.96) 100%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 22% 30%, rgba(185, 106, 41, 0.16) 0%, transparent 52%)",
                }}
              />
            </div>
          )}
        </motion.div>

        {/* Subtle Dark Readability Overlay */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayDarkness }}
          className="absolute inset-0 bg-[#0C1314]"
        />

        {/* Editorial Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Phase 1: Progressive Line-by-Line Statement */}
          <motion.div
            style={{ opacity: phase1GroupOpacity, y: phase1GroupY }}
            className="pointer-events-none space-y-8 sm:space-y-10"
          >
            <h2 className="type-hero text-paper max-w-5xl">
              <motion.span
                style={{ opacity: line1Opacity, y: line1Y }}
                className="block will-change-transform"
              >
                {statementLines[0]}
              </motion.span>
              <motion.span
                style={{ opacity: line2Opacity, y: line2Y }}
                className="block will-change-transform"
              >
                {statementLines[1]}
              </motion.span>
              <motion.span
                style={{ opacity: line3Opacity, y: line3Y }}
                className="block text-[#E59D5C] will-change-transform"
              >
                {statementLines[2]}
              </motion.span>
            </h2>

            <motion.p
              style={{ opacity: supportOpacity, y: supportY }}
              className="type-lead text-base sm:text-xl md:text-2xl text-paper/85 max-w-2xl will-change-transform"
            >
              {lang === "hi"
                ? cinematicClosingContent.supportingCopyHi
                : cinematicClosingContent.supportingCopy}
            </motion.p>
          </motion.div>

          {/* Phase 2: Final Call to Action */}
          <motion.div
            style={{ opacity: phase2Opacity, y: phase2Y }}
            aria-hidden={!ctaInteractive}
            className={`absolute inset-x-5 sm:inset-x-8 lg:inset-x-12 top-1/2 -translate-y-1/2 space-y-8 sm:space-y-10 ${
              ctaInteractive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="space-y-4 sm:space-y-6 max-w-5xl">
              <p className="type-meta text-[#E59D5C]">
                {lang === "hi"
                  ? cinematicClosingContent.finalEyebrowHi
                  : cinematicClosingContent.finalEyebrow}
              </p>
              <h2 className="type-hero text-paper">
                {lang === "hi"
                  ? cinematicClosingContent.finalHeadlineHi
                  : cinematicClosingContent.finalHeadline}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={cinematicClosingContent.primaryCta.href}
                tabIndex={ctaInteractive ? 0 : -1}
                className="type-btn inline-flex items-center gap-2.5 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ochre"
              >
                {lang === "hi"
                  ? cinematicClosingContent.primaryCta.labelHi
                  : cinematicClosingContent.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={cinematicClosingContent.secondaryCta.href}
                tabIndex={ctaInteractive ? 0 : -1}
                className="type-btn inline-flex items-center gap-2.5 border border-paper/45 px-7 py-4 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                {lang === "hi"
                  ? cinematicClosingContent.secondaryCta.labelHi
                  : cinematicClosingContent.secondaryCta.label}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Quiet Documentary Frame Reference */}
        {!imageSrc && (
          <motion.div
            style={{ opacity: plateMetaOpacity }}
            className="pointer-events-none absolute bottom-6 left-5 right-5 sm:left-8 sm:right-8 lg:left-12 lg:right-12 z-10 flex flex-wrap items-center justify-between gap-2"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
              {cinematicClosingContent.plateCode}
            </span>
            <span className="font-mono text-[10px] text-paper/40 hidden sm:inline">
              {lang === "hi"
                ? cinematicClosingContent.closingFooterMetaHi
                : cinematicClosingContent.closingFooterMeta}
            </span>
          </motion.div>
        )}

        {/* Phase 3: Seamless Dissolve into SiteFooter Stone Background (#F0E8D9) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: footerTransitionOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-stone"
        />
      </div>
    </section>
  );
}

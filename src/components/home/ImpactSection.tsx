"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import { impactData, ImpactMetricPlaceholder } from "@/data/siteContent";
import { KineticText } from "@/components/motion/KineticText";
import { PressClippingsSection } from "@/components/editorial/PressClippingsSection";
import { useLanguage } from "@/components/layout/ScriptProvider";

type MetricWithOptionalValue = ImpactMetricPlaceholder;

export function ImpactSection() {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const lines =
    lang === "hi" ? impactData.headlineLinesHi : impactData.headlineLines;

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Subtle warm background transition as section enters and travels
      gsap.fromTo(
        section,
        { backgroundColor: "#FAF7F0" },
        {
          backgroundColor: "#F4EDE0",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 40%",
            scrub: true,
          },
        }
      );

      const cells = grid.querySelectorAll<HTMLElement>("[data-impact-cell]");
      gsap.fromTo(
        cells,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: EASE_CINEMATIC,
          scrollTrigger: {
            trigger: grid,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Count-up strictly for metrics that have a real verified numericValue
      const statEls = grid.querySelectorAll<HTMLElement>("[data-count-target]");
      statEls.forEach((el) => {
        const targetRaw = el.dataset.countTarget;
        const suffix = el.dataset.countSuffix || "";
        if (!targetRaw) return;
        const target = Number(targetRaw);
        if (!Number.isFinite(target)) return;

        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value).toLocaleString("en-IN")}${suffix}`;
          },
        });
      });
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      className="bg-paper text-ink py-20 sm:py-28 lg:py-36 border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-5">
            <p className="type-meta text-earth">
              {lang === "hi"
                ? impactData.sectionCodeHi
                : impactData.sectionCode}
            </p>
            <KineticText
              as="h2"
              lines={lines}
              highlightLineIndex={1}
              highlightColorClass="text-earth"
              className="type-section-heading text-ink"
              splitWords
            />
          </div>

          <div className="lg:col-span-5 space-y-5 lg:pb-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/65 leading-relaxed border-l-2 border-earth pl-4">
              {lang === "hi"
                ? impactData.verificationNoticeHi
                : impactData.verificationNotice}
            </p>
            <div>
              <Link
                href="/our-impact"
                className="type-btn inline-flex items-center gap-2.5 text-ink hover:text-earth transition-colors"
              >
                {lang === "hi" ? "प्रभाव विवरण देखें" : "Explore Our Impact"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Clean Editorial Numerical Grid */}
        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/12"
        >
          {(impactData.metrics as MetricWithOptionalValue[]).map((metric) => (
            <div
              key={metric.id}
              data-impact-cell
              className="border-r border-b border-ink/12 p-7 sm:p-9 flex flex-col justify-between gap-10 will-change-transform"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.16em] text-ink/50">
                  {metric.index}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-river">
                  {lang === "hi" ? metric.statusTagHi : metric.statusTag}
                </span>
              </div>

              <div className="space-y-3">
                <p
                  data-count-target={
                    metric.numericValue !== undefined
                      ? String(metric.numericValue)
                      : undefined
                  }
                  data-count-suffix={metric.numericSuffix}
                  className="type-stat text-5xl sm:text-6xl xl:text-[4rem] text-earth"
                >
                  {metric.valuePlaceholder}
                </p>
                <h3 className="type-sub-heading text-lg sm:text-xl text-ink">
                  {lang === "hi" ? metric.categoryHi : metric.category}
                </h3>
                {(lang === "hi" ? metric.explanationHi : metric.explanation) && (
                  <p className="text-sm text-ink/70 leading-relaxed">
                    {lang === "hi" ? metric.explanationHi : metric.explanation}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* SGHHF in the News — Newspaper Coverage Gallery */}
        <PressClippingsSection embedded />
      </div>
    </section>
  );
}

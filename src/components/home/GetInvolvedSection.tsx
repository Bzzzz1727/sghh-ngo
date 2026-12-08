"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import { getInvolvedBanner } from "@/data/siteContent";
import { KineticText } from "@/components/motion/KineticText";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function GetInvolvedSection() {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const supportColRef = useRef<HTMLDivElement>(null);
  const pathwaysRef = useRef<HTMLDivElement>(null);

  const lines =
    lang === "hi"
      ? getInvolvedBanner.headlineLinesHi
      : getInvolvedBanner.headlineLines;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Smooth scroll-linked colour shift into Brand Saffron Ochre
      gsap.fromTo(
        section,
        { backgroundColor: "#2C241E" },
        {
          backgroundColor: "#9E551B",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 25%",
            scrub: true,
          },
        }
      );

      if (supportColRef.current) {
        gsap.fromTo(
          supportColRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: supportColRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (pathwaysRef.current) {
        const cols = pathwaysRef.current.querySelectorAll("[data-pathway-col]");
        gsap.fromTo(
          cols,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: EASE_CINEMATIC,
            scrollTrigger: {
              trigger: pathwaysRef.current,
              start: "top 85%",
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
      className="bg-earth text-paper py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8 space-y-5">
            <p className="type-meta text-stone">
              {lang === "hi"
                ? getInvolvedBanner.sectionCodeHi
                : getInvolvedBanner.sectionCode}
            </p>
            <KineticText
              as="h2"
              lines={lines}
              className="type-hero text-paper"
            />
          </div>

          <div ref={supportColRef} className="lg:col-span-4 space-y-6">
            <p className="type-body text-base text-paper/90 max-w-md">
              {lang === "hi"
                ? getInvolvedBanner.bodyPlaceholderHi
                : getInvolvedBanner.bodyPlaceholder}
            </p>
            <Link
              href="/get-involved"
              className="type-btn inline-flex items-center gap-2.5 bg-ink px-7 py-4 text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              {lang === "hi" ? "सहभागिता देखें" : "Get Involved"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Staggered Participation Pathways */}
        <div
          ref={pathwaysRef}
          className="grid md:grid-cols-3 border-t border-paper/25 divide-y md:divide-y-0 md:divide-x divide-paper/25"
        >
          {getInvolvedBanner.pathways.map((pathway) => (
            <div
              key={pathway.index}
              data-pathway-col
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 will-change-transform"
            >
              <Link
                href={pathway.href}
                className="group flex flex-col justify-between h-full gap-8"
              >
                <div className="space-y-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-stone block">
                    {pathway.index}
                  </span>
                  <h3 className="type-sub-heading text-3xl text-paper group-hover:text-ink transition-colors">
                    {lang === "hi" ? pathway.titleHi : pathway.title}
                  </h3>
                  <p className="type-body text-sm sm:text-base text-paper/85">
                    {lang === "hi"
                      ? pathway.descriptionHi
                      : pathway.description}
                  </p>
                </div>

                <span className="type-btn inline-flex items-center gap-2 text-paper group-hover:text-ink transition-colors">
                  {lang === "hi" ? "आगे बढ़ें" : "Proceed"}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

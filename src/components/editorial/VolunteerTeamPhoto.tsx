"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface VolunteerTeamPhotoProps {
  className?: string;
  id?: string;
  surface?: "paper" | "stone";
}

/**
 * Editorial "Volunteers / Our People" section featuring the foundation's
 * volunteer group photograph. Uses 16:9 wide framing on tablet/desktop with
 * bottom alignment (cropping only excess upper sky) and 4:3 native framing on
 * mobile so every volunteer on both edges remains completely visible.
 */
export function VolunteerTeamPhoto({
  className = "",
  id = "our-people",
  surface = "paper",
}: VolunteerTeamPhotoProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const frame = frameRef.current;
    const caption = captionRef.current;
    if (!section || !header || !frame || !caption) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 84%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        header,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: EASE_CINEMATIC }
      )
        .fromTo(
          frame,
          { opacity: 0, y: 18, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: EASE_CINEMATIC,
            clearProps: "transform",
          },
          0.1
        )
        .fromTo(
          caption,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, ease: EASE_CINEMATIC },
          0.24
        );
    });

    return () => mm.revert();
  }, [lang]);

  const surfaceClass =
    surface === "stone" ? "bg-stone/45" : "bg-paper";

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      className={`border-b border-ink/12 ${surfaceClass} py-16 sm:py-24 lg:py-28 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading & Pull Quote */}
        <div
          ref={headerRef}
          className="mb-8 sm:mb-10 flex flex-col gap-3 sm:gap-4 max-w-3xl"
        >
          <p className="type-meta text-ochre">
            {isHi ? "कार्य के पीछे के लोग" : "THE PEOPLE BEHIND THE WORK"}
          </p>
          <h2
            id={`${id}-heading`}
            className="type-editorial-quote text-2xl sm:text-3xl lg:text-[2.25rem] text-ink"
          >
            {isHi
              ? "सच्चे लोग। साझा उद्देश्य। सामूहिक पहल।"
              : "Real people. Shared purpose. Collective action."}
          </h2>
        </div>

        {/* Wide Documentary Photograph Frame */}
        <figure className="space-y-4">
          <div
            ref={frameRef}
            className="relative w-full aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-md sm:rounded-lg border border-ink/12 bg-stone will-change-transform"
          >
            <Image
              src="/images/sghhf-volunteers-group.jpg"
              alt={
                isHi
                  ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के स्वयंसेवक समुदाय के बीच एक साथ खड़े हुए"
                  : "Volunteers of Shree Ganga Helping Hands Foundation standing together during community fieldwork"
              }
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1200px"
              className="object-cover object-bottom"
            />
          </div>

          <figcaption
            ref={captionRef}
            className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pt-1"
          >
            <span className="type-body text-sm text-ink/75">
              {isHi
                ? "हमारे स्वयंसेवक, बदलाव लाने के लिए एक साथ मिलकर कार्य करते हुए।"
                : "Our volunteers, working together to make a difference."}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 shrink-0">
              {isHi
                ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन · स्वयंसेवक दल"
                : "SHREE GANGA HELPING HANDS FOUNDATION · VOLUNTEERS"}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

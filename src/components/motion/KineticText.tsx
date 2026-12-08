"use client";

import React, { useEffect, useRef } from "react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";

interface KineticTextProps {
  lines: string[];
  highlightLineIndex?: number;
  highlightColorClass?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  delay?: number;
  splitWords?: boolean;
}

/**
 * Editorial kinetic headline component: reveals lines or words smoothly
 * through masked containers using GSAP + ScrollTrigger (reversing upward).
 */
export function KineticText({
  lines,
  highlightLineIndex,
  highlightColorClass = "text-earth",
  as: Tag = "h2",
  className = "",
  immediate = false,
  delay = 0,
  splitWords = false,
}: KineticTextProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const targets = el.querySelectorAll<HTMLElement>("[data-kinetic-unit]");
    if (!targets.length) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (immediate) {
        gsap.fromTo(
          targets,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: splitWords ? 0.045 : 0.1,
            delay,
            ease: EASE_CINEMATIC,
            clearProps: "transform,opacity",
          }
        );
        return;
      }

      gsap.fromTo(
        targets,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: splitWords ? 0.045 : 0.11,
          delay,
          ease: EASE_CINEMATIC,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => mm.revert();
  }, [immediate, delay, splitWords, lines]);

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, lineIdx) => {
        const isHighlighted = highlightLineIndex === lineIdx;
        const colorCls = isHighlighted ? highlightColorClass : "";

        if (splitWords) {
          const words = line.split(" ");
          return (
            <span key={lineIdx} className={`block ${colorCls}`}>
              {words.map((word, wordIdx) => (
                <span
                  key={wordIdx}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
                >
                  <span data-kinetic-unit className="inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              ))}
            </span>
          );
        }

        return (
          <span key={lineIdx} className={`block overflow-hidden ${colorCls}`}>
            <span data-kinetic-unit className="block will-change-transform">
              {line}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

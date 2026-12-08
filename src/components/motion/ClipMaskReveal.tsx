"use client";

import React, { useEffect, useRef } from "react";
import { gsap, EASE_EDITORIAL } from "@/lib/gsap";

interface ClipMaskRevealProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "center";
  scaleFrom?: number;
  className?: string;
  scrub?: boolean | number;
  immediate?: boolean;
  delay?: number;
}

const hiddenClipMap: Record<"up" | "left" | "center", string> = {
  up: "inset(14% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  center: "inset(6% 6% 6% 6%)",
};

export function ClipMaskReveal({
  children,
  direction = "up",
  scaleFrom = 1.06,
  className = "",
  scrub = false,
  immediate = false,
  delay = 0,
}: ClipMaskRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    if (!root || !media) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fromClip = hiddenClipMap[direction];

      if (immediate) {
        const tl = gsap.timeline({ delay });
        tl.fromTo(
          root,
          { clipPath: fromClip, opacity: 0.85 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: EASE_EDITORIAL,
            clearProps: "clipPath",
          }
        ).fromTo(
          media,
          { scale: scaleFrom },
          {
            scale: 1,
            duration: 1.25,
            ease: EASE_EDITORIAL,
            clearProps: "transform",
          },
          0
        );
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          end: scrub ? "top 35%" : undefined,
          scrub: scrub ? (typeof scrub === "number" ? scrub : 0.6) : false,
          toggleActions: scrub ? undefined : "play none none reverse",
        },
      });

      tl.fromTo(
        root,
        { clipPath: fromClip },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          ease: EASE_EDITORIAL,
          clearProps: scrub ? undefined : "clipPath",
        }
      ).fromTo(
        media,
        { scale: scaleFrom },
        {
          scale: 1,
          duration: 1.1,
          ease: EASE_EDITORIAL,
        },
        0
      );
    });

    return () => mm.revert();
  }, [direction, scaleFrom, scrub, immediate, delay]);

  return (
    <div ref={rootRef} className={`overflow-hidden ${className}`}>
      <div ref={mediaRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { ClipMaskReveal } from "@/components/motion/ClipMaskReveal";

export type PlateTone = "ink" | "river" | "terracotta" | "sand";

interface DocumentaryPlateProps {
  code: string;
  aspect?: string;
  aspectClass?: string;
  caption: string;
  locationMeta?: string;
  tone?: PlateTone;
  mediaType?: "photo" | "video";
  durationPlaceholder?: string;
  /** Optional real photo URL. Renders optimised Next Image when provided. */
  imageSrc?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  className?: string;
  preload?: boolean;
  hideCaption?: boolean;
  captionTone?: "dark" | "light";
  /** Enables GSAP ScrollTrigger clip-path reveal on entry */
  clipReveal?: boolean;
  clipDirection?: "up" | "left" | "center";
  immediateReveal?: boolean;
}

const toneStyles: Record<
  PlateTone,
  {
    bg: string;
    fg: string;
    mutedFg: string;
  }
> = {
  ink: {
    bg: "bg-[#24231F]",
    fg: "text-[#FAF7F0]",
    mutedFg: "text-[#FAF7F0]/60",
  },
  river: {
    bg: "bg-[#D9E7E8]",
    fg: "text-[#191815]",
    mutedFg: "text-[#191815]/60",
  },
  terracotta: {
    bg: "bg-[#EADACA]",
    fg: "text-[#191815]",
    mutedFg: "text-[#191815]/60",
  },
  sand: {
    bg: "bg-[#EFE7D8]",
    fg: "text-[#191815]",
    mutedFg: "text-[#191815]/60",
  },
};

export function DocumentaryPlate({
  code,
  aspect,
  aspectClass = "aspect-[16/10]",
  caption,
  locationMeta,
  tone = "sand",
  mediaType = "photo",
  durationPlaceholder,
  imageSrc,
  imageAlt,
  imageFit = "cover",
  className = "",
  preload = false,
  hideCaption = false,
  captionTone = "dark",
  clipReveal = true,
  clipDirection = "up",
  immediateReveal = false,
}: DocumentaryPlateProps) {
  const palette = toneStyles[tone];
  const captionColor =
    captionTone === "light" ? "text-paper/75" : "text-ink/70";
  const locationColor =
    captionTone === "light" ? "text-paper/50" : "text-ink/50";

  const frameContent = (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${palette.bg}`}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt || caption}
          fill
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
          className={`${
            imageFit === "contain" ? "object-contain" : "object-cover"
          } transition-transform duration-700 ease-out group-hover:scale-[1.025]`}
        />
      ) : (
        <div
          className={`absolute inset-0 flex flex-col justify-between border border-current/12 p-6 sm:p-10 transition-transform duration-700 ease-out group-hover:scale-[1.015] ${palette.fg}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/12 pb-3">
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.18em] ${palette.mutedFg}`}
            >
              {code}
            </span>
            {aspect && (
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.14em] ${palette.mutedFg}`}
              >
                {aspect}
              </span>
            )}
          </div>

          {mediaType === "video" ? (
            <div className="my-auto flex flex-col items-center gap-3 text-center">
              <span className="flex h-12 w-12 items-center justify-center border border-current/40 transition-transform duration-300 group-hover:scale-105">
                <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
              {durationPlaceholder && (
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${palette.mutedFg}`}
                >
                  {durationPlaceholder}
                </span>
              )}
            </div>
          ) : (
            <div className="my-auto max-w-lg space-y-4">
              <span className="block h-px w-10 bg-ochre/75" aria-hidden="true" />
              <p className="font-display text-lg sm:text-xl lg:text-2xl leading-snug tracking-[-0.01em]">
                {caption}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-current/12 pt-3">
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.16em] ${palette.mutedFg}`}
            >
              {locationMeta || "Shree Ganga Helping Hands Foundation"}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <figure className={`group relative flex flex-col ${className}`}>
      {clipReveal ? (
        <ClipMaskReveal
          direction={clipDirection}
          immediate={immediateReveal}
          scaleFrom={1.07}
        >
          {frameContent}
        </ClipMaskReveal>
      ) : (
        frameContent
      )}

      {!hideCaption && (
        <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <span
            className={`font-mono text-[11px] leading-relaxed ${captionColor} max-w-xl`}
          >
            {caption}
          </span>
          {locationMeta && (
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.16em] ${locationColor} shrink-0`}
            >
              {locationMeta}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

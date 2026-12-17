"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface FeaturedVideoPlayerProps {
  videoId: string;
  title: string;
  format?: "16:9" | "9:16";
  categoryLabel?: string;
  playLabel?: string;
  className?: string;
}

/**
 * Responsive YouTube documentary player facade supporting both standard 16:9
 * videos and native 9:16 vertical YouTube Shorts. Displays the authentic
 * YouTube thumbnail with a clear play trigger and mounts the responsive
 * YouTube embed with playback controls on click.
 */
export function FeaturedVideoPlayer({
  videoId,
  title,
  format = "16:9",
  categoryLabel = "Moments from the Field",
  playLabel = "Play Video",
  className = "",
}: FeaturedVideoPlayerProps) {
  const isVertical = format === "9:16";
  const initialThumb = isVertical
    ? `https://i.ytimg.com/vi/${videoId}/oar2.jpg`
    : `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(initialThumb);

  return (
    <div
      className={`relative w-full ${
        isVertical ? "aspect-[9/16]" : "aspect-[16/9]"
      } overflow-hidden rounded-md border border-ink/12 bg-ink shadow-sm ${className}`}
    >
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&controls=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`${playLabel}: ${title}`}
          className="group relative block h-full w-full text-left cursor-pointer"
        >
          <Image
            src={thumbSrc}
            alt={title}
            fill
            sizes={
              isVertical
                ? "(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 320px"
                : "(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 720px"
            }
            onError={() => {
              if (!thumbSrc.includes("hqdefault")) {
                setThumbSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
              }
            }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />

          {/* Subtle documentary contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-ink/35 transition-opacity duration-300 group-hover:opacity-90"
          />

          {/* Top Documentary Label */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="bg-ink/75 backdrop-blur-sm px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper">
              {categoryLabel}
            </span>
          </div>

          {/* Centered Clear Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
            <span
              className={`flex items-center justify-center rounded-full border border-paper/55 bg-earth/95 text-paper shadow-lg transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-ochre ${
                isVertical ? "h-14 w-14" : "h-16 w-16 sm:h-[72px] sm:w-[72px]"
              }`}
            >
              <Play
                className={`fill-current ml-0.5 ${
                  isVertical ? "h-5 w-5" : "h-6 w-6 sm:h-7 sm:w-7"
                }`}
                aria-hidden="true"
              />
            </span>
            <span className="bg-ink/75 backdrop-blur-sm px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper">
              {playLabel}
            </span>
          </div>
        </button>
      )}
    </div>
  );
}

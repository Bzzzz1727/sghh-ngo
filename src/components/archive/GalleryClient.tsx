"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, Film, Play, X } from "lucide-react";
import { galleryData, GalleryItem } from "@/data/gallery";
import { FeaturedVideoPlayer } from "@/components/editorial/FeaturedVideoPlayer";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/components/layout/ScriptProvider";

function getInitialThumb(item: GalleryItem): string {
  if (item.imageSrc) return item.imageSrc;
  if (!item.videoId) return "";
  return item.format === "9:16"
    ? `https://i.ytimg.com/vi/${item.videoId}/oar2.jpg`
    : `https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg`;
}

function ArchiveThumbnail({
  item,
  onSelect,
  isHi,
}: {
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
  isHi: boolean;
}) {
  const [thumbSrc, setThumbSrc] = useState(() => getInitialThumb(item));
  const isVertical = item.format === "9:16";
  const title = isHi ? item.titleHi : item.title;

  return (
    <article className="group flex flex-col justify-between border-b border-ink/15 pb-6 space-y-5">
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`${isHi ? "खोलें" : "Open"}: ${title}`}
          className={`relative block w-full overflow-hidden rounded-md border border-ink/12 bg-ink text-left cursor-pointer ${
            isVertical ? "aspect-[9/16] max-w-[260px] mx-auto sm:mx-0" : "aspect-[16/9]"
          }`}
        >
          {thumbSrc && (
            <Image
              src={thumbSrc}
              alt={item.imageAlt || title}
              fill
              sizes={
                isVertical
                  ? "(max-width: 640px) 75vw, 260px"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
              }
              onError={() => {
                if (item.videoId && !thumbSrc.includes("hqdefault")) {
                  setThumbSrc(
                    `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
                  );
                }
              }}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-ink/25 transition-opacity duration-300 group-hover:opacity-90"
          />

          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1.5 bg-ink/75 backdrop-blur-sm px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper">
              {item.mediaType === "video" ? (
                <Film className="h-3 w-3 text-[#E59D5C]" aria-hidden="true" />
              ) : (
                <Camera className="h-3 w-3 text-[#E59D5C]" aria-hidden="true" />
              )}
              {item.code}
            </span>
          </div>

          {item.mediaType === "video" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/60 bg-earth/90 text-paper shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:bg-ochre">
                <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
            </div>
          )}
        </button>

        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-river">
            {isHi ? item.categoryHi : item.category}
          </p>
          <h2 className="type-sub-heading text-xl sm:text-2xl text-ink group-hover:text-earth transition-colors">
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="text-left cursor-pointer"
            >
              {title}
            </button>
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link
          href={item.relatedInitiativeHref}
          className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/65 hover:text-earth transition-colors inline-flex items-center gap-1"
        >
          {isHi ? item.relatedInitiativeHi : item.relatedInitiative}
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </Link>

        <Link
          href={item.storiesHref}
          className="type-btn inline-flex items-center gap-1 text-ink hover:text-earth transition-colors"
        >
          {isHi ? "कहानियाँ देखें" : "Watch in Stories"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function GalleryClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [mediaFilter, setMediaFilter] = useState<"all" | "photo" | "video">("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hasPhotos = galleryData.some((item) => item.mediaType === "photo");
  const hasVideos = galleryData.some((item) => item.mediaType === "video");

  const items =
    mediaFilter === "all"
      ? galleryData
      : galleryData.filter((i) => i.mediaType === mediaFilter);

  return (
    <div className="space-y-12">
      {/* Subtle Editorial Archive Intro & Cross-Link */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-ink/12 pb-6">
        <p className="type-lead text-base sm:text-lg text-ink/75 max-w-2xl">
          {isHi
            ? "देखभाल, समुदाय और सामूहिक प्रयास के पलों में सँजोया गया हमारा कार्य।"
            : "Our work, captured through moments of care, community and collective action."}
        </p>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          {hasPhotos && hasVideos && (
            <div className="flex flex-wrap gap-2">
              {(["all", "video", "photo"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setMediaFilter(type)}
                  className={`type-btn border px-3.5 py-2 transition-colors cursor-pointer ${
                    mediaFilter === type
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 bg-paper text-ink/70 hover:border-ochre hover:text-ochre"
                  }`}
                >
                  {type === "all"
                    ? isHi
                      ? "सभी"
                      : "All"
                    : type === "video"
                    ? isHi
                      ? "वीडियो"
                      : "Videos"
                    : isHi
                    ? "फ़ोटो"
                    : "Photographs"}
                </button>
              ))}
            </div>
          )}

          <Link
            href="/stories"
            className="type-btn inline-flex items-center gap-2 border border-ink/25 px-4 py-2.5 text-ink hover:border-earth hover:text-earth transition-colors"
          >
            {isHi ? "कहानियाँ एवं सामुदायिक पल" : "Stories & Community Moments"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Expandable Editorial Media Grid */}
      <div className="grid gap-10 md:grid-cols-3 items-start">
        {items.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.08}>
            <ArchiveThumbnail
              item={item}
              onSelect={setSelected}
              isHi={isHi}
            />
          </Reveal>
        ))}
      </div>

      {/* Modal Player / Larger Preview */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isHi ? selected.titleHi : selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className={`relative w-full bg-paper p-5 sm:p-8 border border-ink/15 ${
              selected.format === "9:16" ? "max-w-md" : "max-w-3xl"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/12 pb-4 mb-5">
              <div>
                <p className="type-meta text-ochre">
                  {selected.code} ·{" "}
                  {isHi ? selected.categoryHi : selected.category}
                </p>
                <h2 className="mt-1.5 type-sub-heading text-xl sm:text-2xl text-ink">
                  {isHi ? selected.titleHi : selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="border border-ink/20 p-2 text-ink hover:border-ochre hover:text-ochre cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selected.mediaType === "video" && selected.videoId ? (
              <FeaturedVideoPlayer
                videoId={selected.videoId}
                format={selected.format}
                title={isHi ? selected.titleHi : selected.title}
                categoryLabel={isHi ? selected.categoryHi : selected.category}
                playLabel={isHi ? "वीडियो चलाएं" : "Play Video"}
              />
            ) : selected.imageSrc ? (
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-stone">
                <Image
                  src={selected.imageSrc}
                  alt={selected.imageAlt || selected.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 720px"
                  className="object-contain"
                />
              </div>
            ) : null}

            <div className="mt-4 pt-4 border-t border-ink/12 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={selected.relatedInitiativeHref}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-river hover:text-earth transition-colors inline-flex items-center gap-1"
              >
                {isHi ? selected.relatedInitiativeHi : selected.relatedInitiative}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={selected.storiesHref}
                onClick={() => setSelected(null)}
                className="type-btn inline-flex items-center gap-1.5 text-ink hover:text-earth transition-colors"
              >
                {isHi ? "कहानियाँ देखें" : "Open Stories & Moments"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

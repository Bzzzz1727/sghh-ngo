"use client";

import React, { useEffect, useState } from "react";
import { X, Camera, Film } from "lucide-react";
import { galleryData, GalleryItem } from "@/data/gallery";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";

export function GalleryClient() {
  const [mediaFilter, setMediaFilter] = useState<"all" | "photo" | "video">("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items =
    mediaFilter === "all"
      ? galleryData
      : galleryData.filter((i) => i.mediaType === mediaFilter);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-6">
        <div className="flex flex-wrap gap-2">
          {(["all", "photo", "video"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMediaFilter(type)}
              className={`type-btn border px-4 py-2 transition-colors cursor-pointer ${
                mediaFilter === type
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 bg-paper text-ink/70 hover:border-ochre hover:text-ochre"
              }`}
            >
              {type === "all"
                ? "All Plates & Reels"
                : type === "photo"
                ? "Photographs"
                : "Video Reels"}
            </button>
          ))}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">
          {items.length} archival plates
        </span>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="text-left group cursor-pointer"
          >
            <DocumentaryPlate
              code={item.code}
              aspectClass="aspect-[4/3]"
              caption={item.captionPlaceholder}
              locationMeta={`${item.locationPlaceholder} · ${item.datePlaceholder}`}
              tone={item.tone}
              mediaType={item.mediaType}
              durationPlaceholder={item.durationPlaceholder}
              hideCaption
            />
            <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-ink/12 pb-4">
              <span className="type-sub-heading text-lg text-ink group-hover:text-ochre transition-colors">
                {item.title}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-ink/55 shrink-0">
                {item.mediaType === "video" ? (
                  <Film className="h-3 w-3" />
                ) : (
                  <Camera className="h-3 w-3" />
                )}
                {item.mediaType}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-paper p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/12 pb-4 mb-6">
              <div>
                <p className="type-meta text-ochre">
                  {selected.code} · {selected.category}
                </p>
                <h2 className="mt-2 type-sub-heading text-2xl text-ink">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="border border-ink/20 p-2 text-ink hover:border-ochre hover:text-ochre cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <DocumentaryPlate
              code={selected.code}
              aspectClass="aspect-[16/10]"
              caption={selected.captionPlaceholder}
              locationMeta={`${selected.locationPlaceholder} · ${selected.datePlaceholder}`}
              tone={selected.tone}
              mediaType={selected.mediaType}
              durationPlaceholder={selected.durationPlaceholder}
            />
          </div>
        </div>
      )}
    </div>
  );
}

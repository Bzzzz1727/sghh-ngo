"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, Newspaper, X } from "lucide-react";
import { pressClippingsData, PressClipping } from "@/data/pressClippings";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface PressClippingsSectionProps {
  embedded?: boolean;
  className?: string;
}

export function PressClippingsSection({
  embedded = false,
  className = "",
}: PressClippingsSectionProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [selected, setSelected] = useState<PressClipping | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hasClippings = pressClippingsData.length > 0;

  const content = (
    <div className="space-y-10">
      {/* Editorial Broadsheet Header */}
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-ink/15 pb-6">
          <div className="space-y-2.5">
            <p className="type-meta text-river">
              {isHi ? "प्रेस अभिलेख // समाचार पत्र कतरनें" : "PRESS ARCHIVE // MEDIA COVERAGE"}
            </p>
            <h3 className="type-sub-heading text-3xl sm:text-4xl text-ink">
              {isHi ? "समाचारों में SGHHF" : "SGHHF in the News"}
            </h3>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60 max-w-md">
            {isHi
              ? "मूल समाचार पत्रों के शीर्षक, तिथि और लेख सामग्री के साथ प्रकाशित कतरनें।"
              : "Original newspaper clippings preserved with publication names, headlines, and dates intact."}
          </p>
        </div>
      </Reveal>

      {hasClippings ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-start">
          {pressClippingsData.map((clipping, idx) => (
            <Reveal key={clipping.id} delay={(idx % 3) * 0.08}>
              <article className="group border-b border-ink/15 pb-5 space-y-4">
                <button
                  type="button"
                  onClick={() => setSelected(clipping)}
                  aria-label={`View larger newspaper clipping${clipping.headline ? `: ${clipping.headline}` : ""}`}
                  className="relative block w-full overflow-hidden border border-ink/15 bg-paper p-2.5 sm:p-3 text-left transition-colors hover:border-earth cursor-pointer"
                >
                  <div className="relative w-full overflow-hidden bg-stone/40">
                    <Image
                      src={clipping.imageSrc}
                      alt={clipping.imageAlt}
                      width={clipping.width}
                      height={clipping.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                    <span>{clipping.code}</span>
                    <span className="inline-flex items-center gap-1.5 text-earth">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      {isHi ? "बड़ा देखें" : "Enlarge"}
                    </span>
                  </div>
                </button>

                {(clipping.publication || clipping.date || clipping.headline) && (
                  <div className="space-y-1.5 px-0.5">
                    {(clipping.publication || clipping.date) && (
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                        {clipping.publication && (
                          <span className="text-river">{clipping.publication}</span>
                        )}
                        {clipping.date && <span>{clipping.date}</span>}
                      </div>
                    )}
                    {clipping.headline && (
                      <h4 className="type-sub-heading text-lg text-ink leading-snug">
                        {clipping.headline}
                      </h4>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      ) : (
        /* Restrained Editorial Broadsheet Placeholder Slots (No Fake Clippings) */
        <Reveal>
          <div className="grid md:grid-cols-3 border-t border-l border-ink/15 bg-paper">
            {["PRESS-01", "PRESS-02", "PRESS-03"].map((slotCode) => (
              <div
                key={slotCode}
                className="border-r border-b border-ink/15 p-7 sm:p-8 flex flex-col justify-between gap-10 min-h-[220px]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
                  <span>{slotCode}</span>
                  <span>{isHi ? "मूल कतरन" : "ORIGINAL CLIPPING"}</span>
                </div>

                <div className="space-y-3">
                  <Newspaper
                    className="h-5 w-5 text-earth/70 stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] leading-relaxed text-ink/60">
                    {isHi
                      ? "सत्यापित समाचार पत्र कतरन अपलोड होने के बाद यहाँ प्रदर्शित की जाएगी।"
                      : "Original newspaper clipping awaiting upload."}
                  </p>
                </div>

                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
                  {isHi ? "प्रेस अभिलेख · SGHHF" : "SGHHF PRESS ARCHIVE"}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      {/* Responsive Larger-Size Lightbox Viewer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.headline || selected.imageAlt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-3 sm:p-6 lg:p-10"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-paper p-4 sm:p-7 border border-ink/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/12 pb-4 mb-5">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                  <span className="text-earth">{selected.code}</span>
                  {selected.publication && (
                    <>
                      <span>·</span>
                      <span className="text-river">{selected.publication}</span>
                    </>
                  )}
                  {selected.date && (
                    <>
                      <span>·</span>
                      <span>{selected.date}</span>
                    </>
                  )}
                </div>
                {selected.headline && (
                  <h4 className="type-sub-heading text-xl sm:text-2xl text-ink">
                    {selected.headline}
                  </h4>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close newspaper clipping preview"
                className="border border-ink/25 p-2 text-ink hover:border-earth hover:text-earth transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex justify-center bg-stone/35 p-2 sm:p-4 border border-ink/10">
              <Image
                src={selected.imageSrc}
                alt={selected.imageAlt}
                width={selected.width}
                height={selected.height}
                sizes="(max-width: 1024px) 95vw, 1024px"
                className="max-h-[82vh] w-auto max-w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (embedded) {
    return <div className={`mt-16 sm:mt-24 pt-14 sm:pt-16 border-t border-ink/12 ${className}`}>{content}</div>;
  }

  return (
    <section
      aria-label="SGHHF in the News"
      className={`border-b border-ink/12 bg-paper py-16 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">{content}</div>
    </section>
  );
}

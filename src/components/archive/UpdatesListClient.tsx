"use client";

import React, { useState } from "react";
import { updatesData, UpdateItem } from "@/data/updates";

const types: Array<"All" | UpdateItem["type"]> = [
  "All",
  "Recent Activity",
  "Announcement",
  "Upcoming Event",
  "Campaign Update",
];

export function UpdatesListClient() {
  const [activeType, setActiveType] = useState<"All" | UpdateItem["type"]>("All");

  const filtered =
    activeType === "All"
      ? updatesData
      : updatesData.filter((u) => u.type === activeType);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 border-b border-ink/12 pb-6">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActiveType(t)}
            className={`type-btn border px-4 py-2 transition-colors cursor-pointer ${
              activeType === t
                ? "border-ink bg-ink text-paper"
                : "border-ink/20 bg-paper text-ink/70 hover:border-ochre hover:text-ochre"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="divide-y divide-ink/12 border-b border-ink/12">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="grid gap-4 py-8 md:grid-cols-12 md:items-start"
          >
            <div className="md:col-span-3 space-y-2">
              <p className="font-mono text-xs text-ink/65">
                {item.datePlaceholder}
              </p>
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-ochre">
                {item.type}
              </span>
            </div>

            <div className="md:col-span-6 space-y-2">
              <h2 className="type-sub-heading text-2xl sm:text-3xl text-ink">
                {item.title}
              </h2>
              <p className="type-body text-sm sm:text-base text-ink/75">
                {item.summaryPlaceholder}
              </p>
            </div>

            <div className="md:col-span-3 md:text-right">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-river">
                {item.locationOrMedium}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

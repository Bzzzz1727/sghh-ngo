"use client";

import React, { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { volunteerOpportunities } from "@/data/siteContent";
import { VolunteerApplicationForm } from "@/components/forms/VolunteerApplicationForm";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function VolunteerSectionWorkspace() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [selectedArea, setSelectedArea] = useState<string>("");

  const handleSelectArea = (title: string) => {
    setSelectedArea(title);
    const el = document.getElementById("volunteer-application");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
        {/* Left: Four Volunteer Opportunities */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal className="space-y-3">
            <p className="type-meta text-ochre">
              {isHi ? "स्वयंसेवा के अवसर" : "VOLUNTEER OPPORTUNITIES"}
            </p>
            <h2 className="type-sub-heading text-3xl text-ink">
              {isHi
                ? "अपनी रुचि के अनुसार योगदान दें।"
                : "Four ways to contribute."}
            </h2>
            <p className="type-body text-sm sm:text-base text-ink/75">
              {isHi
                ? "मौजूदा टीम से बाहर के इच्छुक नागरिक भी इन चार क्षेत्रों में से किसी एक को चुनकर आवेदन कर सकते हैं।"
                : "People outside the existing team are welcome to apply in any of these four areas. Select an area to pre-fill the form."}
            </p>
          </Reveal>

          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {volunteerOpportunities.map((op) => {
              const active = selectedArea === op.title;
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => handleSelectArea(op.title)}
                  className={`w-full py-5 px-3 -mx-3 text-left transition-colors cursor-pointer group ${
                    active ? "bg-stone/70" : "hover:bg-stone/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                      {op.index} · {isHi ? op.modeHi : op.mode}
                    </span>
                    <ArrowDownRight
                      className={`h-3.5 w-3.5 transition-transform ${
                        active
                          ? "text-earth translate-x-0.5 translate-y-0.5"
                          : "text-ink/40 group-hover:text-earth"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="type-sub-heading text-lg text-ink group-hover:text-earth transition-colors">
                    {isHi ? op.titleHi : op.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/75 leading-relaxed">
                    {isHi ? op.descriptionHi : op.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Real Volunteer Application Form */}
        <div className="lg:col-span-7">
          <VolunteerApplicationForm
            selectedArea={selectedArea}
            onAreaChange={setSelectedArea}
          />
        </div>
      </div>
    </section>
  );
}

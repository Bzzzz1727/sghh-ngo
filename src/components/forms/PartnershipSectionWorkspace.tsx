"use client";

import React, { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { partnerCollaboratorTypes } from "@/data/siteContent";
import { PartnershipEnquiryForm } from "@/components/forms/PartnershipEnquiryForm";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface PartnershipSectionWorkspaceProps {
  surface?: "paper" | "stone";
}

export function PartnershipSectionWorkspace({
  surface = "stone",
}: PartnershipSectionWorkspaceProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [selectedOrgType, setSelectedOrgType] = useState<string>("");

  const handleSelectType = (label: string) => {
    setSelectedOrgType(label);
    const el = document.getElementById("partnership-enquiry");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const bgClass = surface === "stone" ? "bg-stone/45" : "bg-paper";

  return (
    <section
      id="partner-with-us"
      className={`border-t border-ink/12 ${bgClass} py-16 sm:py-24 scroll-mt-20`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
        {/* Left: Invitation & Potential Collaborators */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal className="space-y-4">
            <p className="type-meta text-river">
              {isHi ? "हमारे साथ साझेदारी करें" : "PARTNER WITH US"}
            </p>
            <h2 className="type-section-heading text-ink">
              {isHi
                ? "आइए मिलकर बदलाव लाएँ।"
                : "Let's Create Change Together."}
            </h2>
            <p className="type-body text-sm sm:text-base text-ink/75">
              {isHi
                ? "हम सामुदायिक पहलों, शैक्षणिक सहयोग, जागरूकता अभियानों और समाज कल्याण गतिविधियों पर सहयोग के लिए संस्थाओं और समूहों का स्वागत करते हैं।"
                : "We invite organisations and institutions to collaborate with Shree Ganga Helping Hands Foundation on community initiatives, educational support, awareness campaigns and social welfare activities."}
            </p>
          </Reveal>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
              {isHi ? "संभावित सहयोगी (चुनें)" : "POTENTIAL COLLABORATORS"}
            </p>
            <div className="divide-y divide-ink/12 border-y border-ink/12">
              {partnerCollaboratorTypes.map((item) => {
                const active = selectedOrgType === item.label;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectType(item.label)}
                    className={`w-full py-4 px-3 -mx-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group ${
                      active ? "bg-paper" : "hover:bg-paper/70"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-ochre shrink-0">
                        {item.index}
                      </span>
                      <span className="type-sub-heading text-base sm:text-lg text-ink group-hover:text-earth transition-colors">
                        {isHi ? item.labelHi : item.label}
                      </span>
                    </div>
                    <ArrowDownRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        active
                          ? "text-earth translate-x-0.5 translate-y-0.5"
                          : "text-ink/40 group-hover:text-earth"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Partnership Enquiry Form */}
        <div className="lg:col-span-7">
          <PartnershipEnquiryForm
            selectedOrgType={selectedOrgType}
            onOrgTypeChange={setSelectedOrgType}
          />
        </div>
      </div>
    </section>
  );
}

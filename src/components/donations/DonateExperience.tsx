"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Clock,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { donationBankDetails } from "@/data/siteContent";
import { VerifiedBankPanel } from "@/components/donations/VerifiedBankPanel";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/components/layout/ScriptProvider";

export function DonateExperience() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const scrollToBankDetails = () => {
    const el = document.getElementById("bank-details");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const heroLines = isHi
    ? ["थोड़ा सा सहयोग।", "बड़ा सकारात्मक बदलाव।"]
    : ["GIVE A LITTLE.", "CHANGE A LOT."];

  const { taxRegistrations, transparencyPolicy } = donationBankDetails;

  const reservedLinks = [
    {
      index: "01",
      title: isHi ? "वार्षिक रिपोर्ट एवं विवरण" : "Annual Reports & Statements",
      note: isHi
        ? "भविष्य की वार्षिक रिपोर्ट और वित्तीय विवरणों के लिए आरक्षित स्थान।"
        : "Reserved archive for future annual reports and financial statements.",
      href: "/annual-reports",
      cta: isHi ? "अभिलेख देखें" : "View Reserved Archive",
    },
    {
      index: "02",
      title: isHi ? "पारदर्शिता एवं सहयोग पृष्ठ" : "Support & Transparency",
      note: isHi
        ? "बैंक विवरण, 12A / 80G स्थिति और पारदर्शिता जानकारी।"
        : "Direct bank details, 12A/80G status, and transparency overview.",
      href: "/support-us",
      cta: isHi ? "विवरण देखें" : "View Overview",
    },
    {
      index: "03",
      title: isHi ? "संपर्क जानकारी" : "Contact Information",
      note: isHi
        ? "सामान्य प्रश्नों के लिए संस्था से सीधे संपर्क करें।"
        : "Reach the foundation desk for general questions.",
      href: "/contact",
      cta: isHi ? "संपर्क करें" : "Contact Desk",
    },
    {
      index: "04",
      title: isHi ? "गोपनीयता एवं शर्तें" : "Privacy & Terms",
      note: isHi
        ? "वेबसाइट उपयोग और गोपनीयता नीति की जानकारी।"
        : "Website privacy policy and terms of use.",
      href: "/privacy-policy",
      cta: isHi ? "नीति देखें" : "Privacy Policy",
    },
  ];

  return (
    <div className="bg-paper text-ink">
      {/* =====================================================================
       * SECTION 1 — HERO & CLEAR DONATION CALL TO ACTION
       * ===================================================================== */}
      <section className="bg-paper pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-ink/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="type-meta text-river mb-6 sm:mb-8">
            {isHi ? "दान एवं पारदर्शिता" : "DONATE // TRANSPARENCY"}
          </p>

          <KineticText
            as="h1"
            lines={heroLines}
            highlightLineIndex={1}
            highlightColorClass="text-earth"
            className="type-hero text-ink max-w-5xl"
            immediate
            splitWords
          />

          <div className="mt-10 sm:mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="lg:col-span-6 type-lead text-base sm:text-xl text-ink/80 max-w-xl">
              {isHi
                ? "आपका प्रत्यक्ष बैंक सहयोग श्री गंगा हेल्पिंग हैंड्स फाउंडेशन की सामुदायिक पहलों और ज़मीनी सहायता प्रयासों को संबल प्रदान करता है।"
                : "Support Shree Ganga Helping Hands Foundation through a direct bank transfer to our verified Punjab National Bank account."}
            </p>

            <div className="lg:col-span-6 flex flex-wrap items-center gap-4 lg:justify-end">
              <button
                type="button"
                onClick={scrollToBankDetails}
                className="group type-btn inline-flex items-center gap-2.5 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ink cursor-pointer"
              >
                <span>
                  {isHi ? "बैंक विवरण से दान करें" : "Donate via Bank Transfer"}
                </span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <Link
                href="/volunteer"
                className="type-btn inline-flex items-center gap-2 border border-ink/25 px-6 py-4 text-ink transition-colors hover:border-ochre hover:text-ochre"
              >
                {isHi ? "स्वयंसेवक बनें" : "Volunteer With Us"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 2 — VERIFIED BANK DETAILS & TRANSFER PROCESS
       * ===================================================================== */}
      <section
        id="bank-details"
        className="bg-paper py-16 sm:py-24 border-b border-ink/12 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="type-meta text-ochre">
                {isHi ? "01 // सत्यापित बैंक खाता" : "01 // VERIFIED BANK DETAILS"}
              </p>
              <h2 className="type-section-heading text-ink">
                {isHi
                  ? donationBankDetails.headingHi
                  : donationBankDetails.heading}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <VerifiedBankPanel />
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 3 — TAX REGISTRATION INFORMATION (12A & 80G RESERVED SPACE)
       * ===================================================================== */}
      <section className="bg-river-deep text-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end border-b border-paper/15 pb-10">
              <div className="lg:col-span-7 space-y-4">
                <p className="type-meta text-[#E59D5C]">
                  {isHi
                    ? "02 // कर पंजीकरण विवरण"
                    : "02 // TAX REGISTRATION INFORMATION"}
                </p>
                <h2 className="type-section-heading text-paper">
                  {isHi ? "12A एवं 80G पंजीकरण।" : "12A & 80G Registrations."}
                </h2>
                <p className="type-body text-base text-paper/85 max-w-2xl">
                  {isHi ? taxRegistrations.summaryHi : taxRegistrations.summary}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="border-l-2 border-[#E59D5C] pl-4 py-1 flex items-start gap-3">
                  <ShieldCheck
                    className="h-4 w-4 text-[#E59D5C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-paper/75 leading-relaxed">
                    {isHi
                      ? taxRegistrations.disclaimerHi
                      : taxRegistrations.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Reserved Certificate Slots (No unverified numbers, dates, or download links) */}
          <div className="grid gap-8 md:grid-cols-2">
            {taxRegistrations.certificates.map((cert, idx) => (
              <Reveal key={cert.code} delay={idx * 0.08}>
                <div className="border border-paper/20 bg-paper/5 p-7 sm:p-8 flex flex-col justify-between gap-8 h-full">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E59D5C]">
                        {cert.code}
                      </span>
                      <FileText
                        className="h-4 w-4 text-paper/50"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="type-sub-heading text-2xl text-paper">
                      {isHi ? cert.titleHi : cert.title}
                    </h3>
                  </div>

                  <div className="border-t border-paper/15 pt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/75">
                    <Clock
                      className="h-3.5 w-3.5 text-[#E59D5C] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{isHi ? cert.statusHi : cert.status}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 4 — TRANSPARENCY & RESERVED FUTURE DOCUMENTS
       * ===================================================================== */}
      <section className="bg-stone/55 py-16 sm:py-24 border-b border-ink/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end border-b border-ink/12 pb-8">
              <div className="lg:col-span-7 space-y-4">
                <p className="type-meta text-river">
                  {isHi
                    ? "03 // पारदर्शिता एवं भविष्य के दस्तावेज़"
                    : "03 // TRANSPARENCY"}
                </p>
                <h2 className="type-section-heading text-ink">
                  {isHi
                    ? "पारदर्शिता दस्तावेज़ स्थान।"
                    : "Public Records & Future Documents."}
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="type-body text-sm sm:text-base text-ink/75 border-l-2 border-river pl-4">
                  {isHi
                    ? transparencyPolicy.summaryHi
                    : transparencyPolicy.summary}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15 bg-paper">
            {reservedLinks.map((item) => (
              <Link
                key={item.index}
                href={item.href}
                className="group border-r border-b border-ink/15 p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors hover:bg-stone/45"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-ochre block">
                    {item.index}
                  </span>
                  <h3 className="type-sub-heading text-xl text-ink group-hover:text-earth transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink/70 leading-relaxed">
                    {item.note}
                  </p>
                </div>

                <span className="type-btn inline-flex items-center gap-2 text-ink group-hover:text-earth transition-colors">
                  {item.cta}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 5 — CLOSING CTA
       * ===================================================================== */}
      <section className="bg-ink text-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="type-meta text-ochre">
                  SHREE GANGA HELPING HANDS FOUNDATION
                </p>
                <h2 className="type-hero text-paper">
                  {isHi
                    ? "हर सहयोगी हाथ मायने रखता है।"
                    : "EVERY HELPING HAND COUNTS."}
                </h2>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <p className="type-body text-base text-paper/80">
                  {isHi
                    ? "प्रत्यक्ष बैंक हस्तांतरण या स्वयंसेवा के माध्यम से समुदाय के साथ जुड़ें।"
                    : "Support community initiatives through direct bank transfer or by volunteering your time."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={scrollToBankDetails}
                    className="type-btn inline-flex items-center gap-2.5 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ochre cursor-pointer"
                  >
                    <span>
                      {isHi ? "बैंक विवरण देखें" : "Donate via Bank Transfer"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    href="/volunteer"
                    className="type-btn inline-flex items-center gap-2 border border-paper/35 px-6 py-4 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    {isHi ? "स्वयंसेवक बनें" : "Volunteer"}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

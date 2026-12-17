"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { WhatsAppIcon } from "@/components/editorial/SocialIcons";
import { useLanguage } from "@/components/layout/ScriptProvider";
import { contactInfo, siteIdentity } from "@/data/siteContent";
import {
  privacyPolicyData,
  termsConditionsData,
  type LegalSection,
} from "@/data/legalDocuments";

interface LegalDocumentViewProps {
  kind: "privacy" | "terms";
}

function renderActionLink(action: NonNullable<LegalSection["actionLink"]>, isHi: boolean) {
  const label = isHi ? action.labelHi : action.label;

  if (action.type === "whatsapp") {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className="type-btn mt-4 inline-flex items-center gap-2.5 border border-river/40 bg-paper px-5 py-3 text-river transition-colors hover:border-river hover:bg-river hover:text-paper"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link
      href={action.href}
      className="type-btn mt-4 inline-flex items-center gap-2 border border-ink/25 bg-paper px-5 py-3 text-ink transition-colors hover:border-earth hover:text-earth"
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}

export function LegalDocumentView({ kind }: LegalDocumentViewProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const doc = kind === "privacy" ? privacyPolicyData : termsConditionsData;
  const siblingLink =
    kind === "privacy"
      ? {
          href: "/terms",
          label: isHi ? "नियम एवं शर्तें पढ़ें" : "Read Terms & Conditions",
        }
      : {
          href: "/privacy-policy",
          label: isHi ? "गोपनीयता नीति पढ़ें" : "Read Privacy Policy",
        };

  return (
    <>
      <PageHeader
        code={doc.code}
        codeHi={doc.codeHi}
        title={doc.title}
        titleHi={doc.titleHi}
        subtitle={doc.subtitle}
        subtitleHi={doc.subtitleHi}
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: doc.title, labelHi: doc.titleHi },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 space-y-12">
          {/* Editorial Introduction */}
          <div className="border-t border-ink/20 pt-6 grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="type-meta text-ochre">
                {isHi ? "संस्थागत दस्तावेज़" : "OFFICIAL NOTICE"}
              </p>
              <p className="font-mono text-xs text-ink/60">
                {isHi
                  ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन"
                  : siteIdentity.name}
              </p>
            </div>
            <p className="lg:col-span-8 type-body text-base sm:text-lg leading-relaxed text-ink/85">
              {isHi ? doc.introHi : doc.intro}
            </p>
          </div>

          {/* Document Sections */}
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {doc.sections.map((section) => {
              const paragraphs = isHi ? section.paragraphsHi : section.paragraphs;
              return (
                <article
                  key={section.number}
                  className="py-10 sm:py-12 grid gap-6 lg:grid-cols-12 items-start"
                >
                  <div className="lg:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-ochre tracking-[0.16em]">
                      {section.number}
                    </span>
                    <h2 className="type-sub-heading text-xl sm:text-2xl text-ink">
                      {isHi ? section.headingHi : section.heading}
                    </h2>
                  </div>

                  <div className="lg:col-span-8 space-y-4 type-body text-base text-ink/80 leading-relaxed">
                    {paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-3 pt-1">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-ochre"
                              aria-hidden="true"
                            />
                            <span>{isHi ? bullet.hi : bullet.en}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.actionLink &&
                      renderActionLink(section.actionLink, isHi)}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Verified Contact Details Box */}
          <div className="bg-stone/60 border border-ink/12 p-6 sm:p-10 space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-ink/12 pb-6">
              <div className="space-y-2">
                <p className="type-meta text-ochre">
                  {isHi ? "संपर्क एवं उत्तरदायित्व" : "CONTACT DETAILS"}
                </p>
                <h2 className="type-sub-heading text-2xl text-ink">
                  {isHi
                    ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन"
                    : siteIdentity.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-ink/70">
                <UserCheck className="h-4 w-4 text-river shrink-0" aria-hidden="true" />
                <span>
                  {isHi
                    ? "उत्तरदायी: एडवोकेट अनुपम तिवारी (संस्थापक एवं सचिव)"
                    : "Contact Person: Adv. Anupam Tiwari, Founder & Secretary"}
                </span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-sm text-ink/85">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
                  {isHi ? "स्थान" : "Location"}
                </p>
                <p className="inline-flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{isHi ? contactInfo.locationHi : contactInfo.location}</span>
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
                  {isHi ? "ईमेल" : "Email"}
                </p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-start gap-2 hover:text-earth transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-earth shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{contactInfo.email}</span>
                </a>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
                  {isHi ? "फ़ोन" : "Phone"}
                </p>
                <a
                  href={contactInfo.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-xs hover:text-earth transition-colors"
                >
                  <Phone className="h-4 w-4 text-river shrink-0" aria-hidden="true" />
                  <span>{contactInfo.phone}</span>
                </a>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
                  {isHi ? "व्हाट्सऐप (गोपनीयता अनुरोध)" : "WhatsApp (Privacy Requests)"}
                </p>
                <a
                  href={contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-river hover:text-earth transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{contactInfo.whatsapp}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="border-t border-ink/12 pt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] text-ink/65">
                <ShieldCheck className="h-4 w-4 text-river shrink-0" aria-hidden="true" />
                <span>
                  {isHi
                    ? "पंजीकरण पहचान संख्या: UP/2025/0492882 • स्थापित: 21 अक्टूबर 2023"
                    : "Organisation ID: UP/2025/0492882 • Established 21 October 2023"}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={siblingLink.href}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink hover:text-earth underline decoration-ink/25 transition-colors"
                >
                  {siblingLink.label}
                </Link>
                <Link
                  href="/donate"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink hover:text-earth underline decoration-ink/25 transition-colors"
                >
                  {isHi ? "दान एवं पारदर्शिता" : "Donations & Transparency"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { contactInfo, siteIdentity } from "@/data/siteContent";
import { SghhfLogo } from "@/components/editorial/SghhfLogo";
import { useLanguage } from "./ScriptProvider";

export function SiteFooter() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-ink/12 bg-stone text-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Top Row: Official Logo + Intro + Brand Donation CTA */}
        <div className="grid gap-10 border-b border-ink/12 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-5">
            <Link href="/" aria-label="Shree Ganga Helping Hands Foundation Home">
              <SghhfLogo variant="footer" />
            </Link>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-ink/75">
              {lang === "hi"
                ? siteIdentity.hindi.shortDescription
                : siteIdentity.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-3 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ink"
            >
              {lang === "hi" ? "सहयोग / दान करें" : "Donate Now"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Navigation, Contact & Social Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 border-b border-ink/12">
          <div className="lg:col-span-3">
            <h2 className="type-meta text-ink/55 mb-5">
              {lang === "hi" ? "मुख्य नेविगेशन" : "Navigation"}
            </h2>
            <ul className="space-y-3">
              {footerNavigation.primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink/80 hover:text-earth transition-colors"
                  >
                    {lang === "hi" ? item.labelHi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="type-meta text-ink/55 mb-5">
              {lang === "hi" ? "अभिलेखागार एवं पारदर्शिता" : "Archive & Records"}
            </h2>
            <ul className="space-y-3">
              {footerNavigation.records.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink/80 hover:text-earth transition-colors"
                  >
                    {lang === "hi" ? item.labelHi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h2 className="type-meta text-ink/55">
              {lang === "hi" ? "संपर्क विवरण (प्लेसहोल्डर)" : "Contact"}
            </h2>
            <div className="space-y-2 text-sm text-ink/80 leading-relaxed">
              <p>{contactInfo.officeAddressPlaceholder}</p>
              <p className="font-mono text-xs text-ink/75">
                {contactInfo.emailPlaceholder}
              </p>
              <p className="font-mono text-xs text-ink/75">
                {contactInfo.phonePlaceholder}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="type-meta text-ink/55">
              {lang === "hi" ? "सोशल लिंक" : "Social"}
            </h2>
            <ul className="space-y-2.5">
              {contactInfo.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/75 hover:text-earth transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-ink/60">
            © {siteIdentity.copyrightYear} {siteIdentity.name}
          </p>
          <div className="flex items-center gap-6">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70 hover:text-earth transition-colors"
              >
                {lang === "hi" ? item.labelHi : item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

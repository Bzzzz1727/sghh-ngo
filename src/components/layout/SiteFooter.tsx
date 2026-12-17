"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { contactInfo, siteIdentity } from "@/data/siteContent";
import { SghhfLogo } from "@/components/editorial/SghhfLogo";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/editorial/SocialIcons";
import { useLanguage } from "./ScriptProvider";

function renderSocialIcon(id: "youtube" | "instagram" | "facebook") {
  switch (id) {
    case "youtube":
      return <YouTubeIcon className="h-4 w-4 shrink-0" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4 shrink-0" />;
    case "facebook":
      return <FacebookIcon className="h-4 w-4 shrink-0" />;
  }
}

export function SiteFooter() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <footer className="border-t border-ink/12 bg-stone text-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Top Row: Official Logo + Intro + Volunteer & Donation CTAs */}
        <div className="grid gap-10 border-b border-ink/12 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-5">
            <Link
              href="/"
              aria-label="Shree Ganga Helping Hands Foundation Home"
            >
              <SghhfLogo variant="footer" />
            </Link>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-ink/75">
              {isHi
                ? siteIdentity.hindi.shortDescription
                : siteIdentity.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center gap-3 sm:gap-4 lg:justify-end">
            <Link
              href="/volunteer"
              className="type-btn inline-flex items-center gap-2.5 border border-ink/30 px-6 py-4 text-ink transition-colors hover:border-earth hover:text-earth"
            >
              {isHi ? "स्वयंसेवक बनें" : "Volunteer With Us"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/donate"
              className="type-btn inline-flex items-center gap-3 bg-earth px-7 py-4 text-paper transition-colors hover:bg-ink"
            >
              {isHi ? "सहयोग / दान करें" : "Donate Now"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Navigation, Contact & Social Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 border-b border-ink/12">
          <div className="lg:col-span-3">
            <h2 className="type-meta text-ink/55 mb-5">
              {isHi ? "मुख्य नेविगेशन" : "Navigation"}
            </h2>
            <ul className="space-y-3">
              {footerNavigation.primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink/80 hover:text-earth transition-colors"
                  >
                    {isHi ? item.labelHi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="type-meta text-ink/55 mb-5">
              {isHi ? "अभिलेखागार एवं पारदर्शिता" : "Archive & Records"}
            </h2>
            <ul className="space-y-3">
              {footerNavigation.records.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink/80 hover:text-earth transition-colors"
                  >
                    {isHi ? item.labelHi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h2 className="type-meta text-ink/55">
              {isHi ? "संपर्क विवरण" : "Contact"}
            </h2>
            <ul className="space-y-3 text-sm text-ink/85">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-earth transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-earth shrink-0" aria-hidden="true" />
                  <span>{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.phoneHref}
                  className="inline-flex items-center gap-2.5 font-mono text-xs hover:text-earth transition-colors"
                >
                  <Phone className="h-4 w-4 text-river shrink-0" aria-hidden="true" />
                  <span>{contactInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-earth transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4 text-river shrink-0" />
                  <span>
                    {isHi
                      ? `व्हाट्सऐप: ${contactInfo.whatsapp}`
                      : `WhatsApp: ${contactInfo.whatsapp}`}
                  </span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-ink/75">
                <MapPin className="h-4 w-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {isHi ? contactInfo.locationHi : contactInfo.location}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="type-meta text-ink/55">
              {isHi ? "सोशल मीडिया" : "Social Media"}
            </h2>
            <ul className="space-y-3">
              {contactInfo.socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/80 hover:text-earth transition-colors"
                  >
                    {renderSocialIcon(social.id)}
                    <span>{isHi ? social.labelHi : social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-ink/65">
            © {siteIdentity.copyrightYear}{" "}
            {isHi
              ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन"
              : siteIdentity.name}
          </p>
          <div className="flex items-center gap-6">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70 hover:text-earth transition-colors"
              >
                {isHi ? item.labelHi : item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

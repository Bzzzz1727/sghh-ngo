"use client";

import React from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { IntakeForm } from "@/components/forms/IntakeForm";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/editorial/SocialIcons";
import { contactInfo } from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

function renderSocialIcon(id: "youtube" | "instagram" | "facebook") {
  switch (id) {
    case "youtube":
      return <YouTubeIcon className="h-4 w-4 text-paper/85 group-hover:text-[#E59D5C] transition-colors" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4 text-paper/85 group-hover:text-[#E59D5C] transition-colors" />;
    case "facebook":
      return <FacebookIcon className="h-4 w-4 text-paper/85 group-hover:text-[#E59D5C] transition-colors" />;
  }
}

export function ContactExperience() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <>
      <PageHeader
        code="CONTACT // REACH THE FOUNDATION"
        codeHi="संपर्क // संस्था से जुड़ें"
        title="Speak with us directly."
        titleHi="हमसे सीधे संपर्क करें।"
        subtitle="Reach Shree Ganga Helping Hands Foundation by email, phone, WhatsApp, or our official social channels."
        subtitleHi="ईमेल, फ़ोन, व्हाट्सऐप या हमारे आधिकारिक सोशल मीडिया चैनलों के माध्यम से श्री गंगा हेल्पिंग हैंड्स फाउंडेशन से संपर्क करें।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Contact", labelHi: "संपर्क" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
          {/* Left: Verified Contact Information & Official Social Media */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-ink/20 pt-6 space-y-6">
              <p className="type-meta text-ochre">
                {isHi ? "संपर्क जानकारी" : "CONTACT INFORMATION"}
              </p>

              <div className="space-y-6 text-sm text-ink/85">
                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-earth shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 mb-1">
                      {isHi ? "ईमेल" : "Email"}
                    </p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-sans text-base font-medium text-ink hover:text-earth transition-colors break-all"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-river shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 mb-1">
                      {isHi ? "फ़ोन" : "Phone"}
                    </p>
                    <a
                      href={contactInfo.phoneHref}
                      className="font-mono text-sm font-medium text-ink hover:text-earth transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <WhatsAppIcon className="h-4 w-4 text-river shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 mb-1">
                      {isHi ? "व्हाट्सऐप" : "WhatsApp"}
                    </p>
                    <a
                      href={contactInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-sm font-medium text-ink hover:text-earth transition-colors"
                    >
                      <span>
                        {isHi
                          ? `व्हाट्सऐप पर चैट करें (${contactInfo.whatsapp})`
                          : `Chat on WhatsApp (${contactInfo.whatsapp})`}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-ochre shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 mb-1">
                      {isHi ? "स्थान" : "Location"}
                    </p>
                    <p className="text-base text-ink/85">
                      {isHi ? contactInfo.locationHi : contactInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Social Media Channels */}
            <div className="bg-river-deep text-paper p-7 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E59D5C] block">
                  {isHi ? "आधिकारिक सोशल मीडिया" : "OFFICIAL SOCIAL MEDIA"}
                </span>
                <p className="type-sub-heading text-2xl text-paper">
                  {isHi
                    ? "हमारे सामुदायिक कार्यों से जुड़ें।"
                    : "Follow our work in the community."}
                </p>
              </div>

              <ul className="divide-y divide-paper/15 border-t border-paper/15">
                {contactInfo.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group py-4 flex items-center justify-between gap-4 text-paper hover:text-[#E59D5C] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {renderSocialIcon(social.id)}
                        <div>
                          <span className="block font-sans text-sm font-medium">
                            {isHi ? social.labelHi : social.label}
                          </span>
                          <span className="block font-mono text-[11px] text-paper/60">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-paper/60 group-hover:text-[#E59D5C] transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Direct Correspondence Form */}
          <div className="lg:col-span-7">
            <IntakeForm kind="contact" />
          </div>
        </div>
      </section>
    </>
  );
}

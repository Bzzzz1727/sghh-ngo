import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { IntakeForm } from "@/components/forms/IntakeForm";
import { contactInfo } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact form, office address, phone, email, and location placeholder for Shree Ganga Helping Hands Foundation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        code="CONTACT // REACH THE FOUNDATION"
        title="Speak with us directly."
        subtitle="Reach out for community referrals, volunteer onboarding, press/documentary queries, or institutional correspondence."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12 items-start">
          {/* Contact Details + Minimal Typographic Location Block */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-ink/20 pt-6 space-y-6">
              <p className="type-meta text-ochre">OFFICE PLACEHOLDERS</p>

              <div className="space-y-5 text-sm text-ink/80">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-ochre shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-1">
                      Registered Address
                    </p>
                    <p>{contactInfo.officeAddressPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-river shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-1">
                      Telephone
                    </p>
                    <p className="font-mono text-xs">
                      {contactInfo.phonePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-river shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-1">
                      Electronic Mail
                    </p>
                    <p className="font-mono text-xs">
                      {contactInfo.emailPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-ink/50 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-1">
                      Office Hours
                    </p>
                    <p className="font-mono text-xs">
                      {contactInfo.officeHoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Location Coordinates Block */}
            <div className="bg-river-deep text-paper p-8 space-y-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E59D5C] block">
                LOCATION & REGION
              </span>
              <p className="type-sub-heading text-2xl text-paper">
                Unnao & Regional Field Operations, Uttar Pradesh
              </p>
              <div className="border-t border-paper/15 pt-4">
                <p className="font-mono text-xs text-paper/75 leading-relaxed">
                  [Interactive Map / Coordinates Placeholder — Embed verified OpenStreetMap or map coordinates once the registered office address is confirmed.]
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <IntakeForm kind="contact" />
          </div>
        </div>
      </section>
    </>
  );
}

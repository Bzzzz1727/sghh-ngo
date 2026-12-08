"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

export type FormKind = "volunteer" | "partnership" | "contact";

interface IntakeFormProps {
  kind: FormKind;
  heading?: string;
  description?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  organisationOrCity: string;
  interestArea: string;
  availabilityOrScope: string;
  message: string;
  consent: boolean;
}

const initialFormState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  organisationOrCity: "",
  interestArea: "",
  availabilityOrScope: "",
  message: "",
  consent: false,
};

const formMeta: Record<
  FormKind,
  {
    code: string;
    defaultHeading: string;
    defaultDescription: string;
    orgLabel: string;
    orgPlaceholder: string;
    interestLabel: string;
    interestOptions: string[];
    scopeLabel: string;
    scopeOptions: string[];
    submitLabel: string;
  }
> = {
  volunteer: {
    code: "FORM // VOLUNTEER INTAKE",
    defaultHeading: "Offer your time and presence.",
    defaultDescription:
      "Share your availability and areas where you wish to contribute. Connect form endpoint before production deployment.",
    orgLabel: "City / Neighbourhood",
    orgPlaceholder: "e.g. Unnao, Kanpur, Lucknow",
    interestLabel: "Preferred Participation Area",
    interestOptions: [
      "Field Coordination & Community Drives",
      "Documentary Photography / Filmmaking",
      "Editorial Writing & Translation (EN / Hindi)",
      "Logistics, Research & Operations",
    ],
    scopeLabel: "Typical Availability",
    scopeOptions: [
      "Weekends (4–6 hrs/week)",
      "Weekday Field Hours",
      "Project / Seasonal Campaigns",
      "Remote Documentation Support",
    ],
    submitLabel: "Submit Volunteer Application",
  },
  partnership: {
    code: "FORM // INSTITUTIONAL & COMMUNITY PARTNERSHIP",
    defaultHeading: "Collaborate with SGHHF.",
    defaultDescription:
      "For civil society groups, schools, civic bodies, and CSR teams exploring grounded long-term collaboration.",
    orgLabel: "Organisation / Institution Name",
    orgPlaceholder: "Organisation, collective, or institution",
    interestLabel: "Nature of Collaboration",
    interestOptions: [
      "CSR / Institutional Grant Partnership",
      "Grassroots Co-Implementation",
      "Academic / Research Documentation",
      "In-Kind Resource or Venue Support",
    ],
    scopeLabel: "Proposed Timeline",
    scopeOptions: [
      "Immediate / Current Quarter",
      "Upcoming Seasonal Cycle",
      "Multi-Year Strategic Alignment",
    ],
    submitLabel: "Send Partnership Enquiry",
  },
  contact: {
    code: "FORM // DIRECT CORRESPONDENCE",
    defaultHeading: "Write to the foundation desk.",
    defaultDescription:
      "For general questions, media/archive requests, or community referrals.",
    orgLabel: "City / Affiliation (Optional)",
    orgPlaceholder: "Optional city or organisation",
    interestLabel: "Subject Category",
    interestOptions: [
      "General Foundation Enquiry",
      "Programme / Field Information",
      "Press & Documentary Archive",
      "Governance & Records Request",
    ],
    scopeLabel: "Preferred Response Mode",
    scopeOptions: ["Email", "Telephone Callback"],
    submitLabel: "Send Message",
  },
};

export function IntakeForm({ kind, heading, description }: IntakeFormProps) {
  const meta = formMeta[kind];
  const [values, setValues] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (values.phone.trim() && !/^[+\d\s()-]{7,18}$/.test(values.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number or leave blank.";
    }

    if (kind !== "contact" && !values.organisationOrCity.trim()) {
      nextErrors.organisationOrCity = `Please specify your ${meta.orgLabel.toLowerCase()}.`;
    }

    if (!values.interestArea) {
      nextErrors.interestArea = "Please choose an option.";
    }

    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = "Please add a brief note (at least 12 characters).";
    }

    if (!values.consent) {
      nextErrors.consent = "Please confirm consent so your enquiry can be reviewed.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(initialFormState);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="border-t border-ink/20 pt-8 sm:pt-10">
      <div className="border-b border-ink/12 pb-6 mb-8">
        <p className="type-meta text-ochre">{meta.code}</p>
        <h2 className="mt-3 type-sub-heading text-2xl sm:text-3xl text-ink">
          {heading || meta.defaultHeading}
        </h2>
        <p className="mt-2 text-sm text-ink/70 leading-relaxed max-w-xl">
          {description || meta.defaultDescription}
        </p>
      </div>

      {submitted ? (
        <div
          role="status"
          className="border-l-2 border-river bg-stone/60 p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-river shrink-0 mt-0.5" />
            <div>
              <h3 className="type-sub-heading text-xl text-ink">
                Submission preview recorded locally
              </h3>
              <p className="mt-1 text-sm text-ink/80 leading-relaxed">
                Thank you, <strong>{values.fullName}</strong>. Your form passed validation. Because this is the frontend build, connect this form component to SGHHF&apos;s backend API or email service before production launch.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="type-btn border border-ink px-4 py-2.5 text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
          >
            Submit Another Response
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${kind}-fullName`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                Full Name *
              </label>
              <input
                id={`${kind}-fullName`}
                type="text"
                value={values.fullName}
                onChange={(e) =>
                  setValues({ ...values, fullName: e.target.value })
                }
                placeholder="Your full name"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${kind}-email`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                Email Address *
              </label>
              <input
                id={`${kind}-email`}
                type="email"
                value={values.email}
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
                placeholder="name@example.org"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${kind}-phone`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                Phone Number (Optional)
              </label>
              <input
                id={`${kind}-phone`}
                type="tel"
                value={values.phone}
                onChange={(e) =>
                  setValues({ ...values, phone: e.target.value })
                }
                placeholder="+91 00000 00000"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {errors.phone && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${kind}-org`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {meta.orgLabel} {kind !== "contact" ? "*" : ""}
              </label>
              <input
                id={`${kind}-org`}
                type="text"
                value={values.organisationOrCity}
                onChange={(e) =>
                  setValues({ ...values, organisationOrCity: e.target.value })
                }
                placeholder={meta.orgPlaceholder}
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {errors.organisationOrCity && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.organisationOrCity}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${kind}-interest`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {meta.interestLabel} *
              </label>
              <select
                id={`${kind}-interest`}
                value={values.interestArea}
                onChange={(e) =>
                  setValues({ ...values, interestArea: e.target.value })
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              >
                <option value="">Select an option</option>
                {meta.interestOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.interestArea && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.interestArea}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${kind}-scope`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {meta.scopeLabel}
              </label>
              <select
                id={`${kind}-scope`}
                value={values.availabilityOrScope}
                onChange={(e) =>
                  setValues({ ...values, availabilityOrScope: e.target.value })
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              >
                <option value="">Select preference</option>
                {meta.scopeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${kind}-message`}
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
            >
              Notes / Message *
            </label>
            <textarea
              id={`${kind}-message`}
              rows={4}
              value={values.message}
              onChange={(e) =>
                setValues({ ...values, message: e.target.value })
              }
              placeholder="Share context, skills, questions, or proposed collaboration..."
              className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
            />
            {errors.message && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.message}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={values.consent}
                onChange={(e) =>
                  setValues({ ...values, consent: e.target.checked })
                }
                className="mt-1 h-4 w-4 accent-ochre"
              />
              <span className="text-xs text-ink/70 leading-relaxed">
                I understand this form records an enquiry for Shree Ganga Helping Hands Foundation review and consent to follow-up via the contact details provided.
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.consent}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="type-btn inline-flex items-center justify-center bg-ink px-8 py-4 text-paper transition-colors hover:bg-ochre cursor-pointer"
            >
              {meta.submitLabel}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/components/layout/ScriptProvider";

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
    codeHi: string;
    defaultHeading: string;
    defaultHeadingHi: string;
    defaultDescription: string;
    defaultDescriptionHi: string;
    orgLabel: string;
    orgLabelHi: string;
    orgPlaceholder: string;
    orgPlaceholderHi: string;
    interestLabel: string;
    interestLabelHi: string;
    interestOptions: { value: string; labelHi: string }[];
    scopeLabel: string;
    scopeLabelHi: string;
    scopeOptions: { value: string; labelHi: string }[];
    submitLabel: string;
    submitLabelHi: string;
  }
> = {
  volunteer: {
    code: "FORM // VOLUNTEER INTAKE",
    codeHi: "फ़ॉर्म // स्वयंसेवक आवेदन",
    defaultHeading: "Offer your time and presence.",
    defaultHeadingHi: "अपना समय और सहयोग दें।",
    defaultDescription:
      "Share your availability and areas where you wish to contribute.",
    defaultDescriptionHi:
      "अपनी उपलब्धता और योगदान के क्षेत्र साझा करें।",
    orgLabel: "City / Neighbourhood",
    orgLabelHi: "शहर / क्षेत्र",
    orgPlaceholder: "e.g. Lucknow, Unnao, Kanpur",
    orgPlaceholderHi: "जैसे: लखनऊ, उन्नाव, कानपुर",
    interestLabel: "Preferred Participation Area",
    interestLabelHi: "पसंदीदा सहभागिता क्षेत्र",
    interestOptions: [
      { value: "Community Outreach", labelHi: "सामुदायिक पहुंच" },
      { value: "Education & Mentorship", labelHi: "शिक्षा एवं मार्गदर्शन" },
      { value: "Events & Campaigns", labelHi: "कार्यक्रम एवं अभियान" },
      { value: "Creative & Digital Support", labelHi: "रचनात्मक एवं डिजिटल सहयोग" },
    ],
    scopeLabel: "Typical Availability",
    scopeLabelHi: "उपलब्धता",
    scopeOptions: [
      { value: "Weekends (4–6 hrs/week)", labelHi: "सप्ताहांत (4–6 घंटे/सप्ताह)" },
      { value: "Weekday Field Hours", labelHi: "सप्ताह के दिनों में क्षेत्रीय समय" },
      { value: "Project / Seasonal Campaigns", labelHi: "परियोजना / मौसमी अभियान" },
      { value: "Remote Support", labelHi: "रिमोट सहयोग" },
    ],
    submitLabel: "Submit Volunteer Application",
    submitLabelHi: "स्वयंसेवक आवेदन भेजें",
  },
  partnership: {
    code: "FORM // INSTITUTIONAL & COMMUNITY PARTNERSHIP",
    codeHi: "फ़ॉर्म // संस्थागत एवं सामुदायिक साझेदारी",
    defaultHeading: "Collaborate with SGHHF.",
    defaultHeadingHi: "SGHHF के साथ सहयोग करें।",
    defaultDescription:
      "For civil society groups, schools, civic bodies, and CSR teams exploring grounded collaboration.",
    defaultDescriptionHi:
      "सार्थक सहयोग के इच्छुक सामाजिक संगठनों, विद्यालयों, संस्थाओं और समूहों के लिए।",
    orgLabel: "Organisation / Institution Name",
    orgLabelHi: "संस्था / संगठन का नाम",
    orgPlaceholder: "Organisation, collective, or institution",
    orgPlaceholderHi: "संगठन, समूह या संस्थान का नाम",
    interestLabel: "Nature of Collaboration",
    interestLabelHi: "सहयोग का स्वरूप",
    interestOptions: [
      { value: "Community Initiatives", labelHi: "सामुदायिक पहलें" },
      { value: "Educational Support", labelHi: "शैक्षणिक सहयोग" },
      { value: "Awareness Campaigns", labelHi: "जागरूकता अभियान" },
      { value: "Social Welfare Activities", labelHi: "समाज कल्याण गतिविधियाँ" },
    ],
    scopeLabel: "Proposed Timeline",
    scopeLabelHi: "प्रस्तावित समय-सीमा",
    scopeOptions: [
      { value: "Immediate / Current Quarter", labelHi: "तत्काल / वर्तमान तिमाही" },
      { value: "Upcoming Seasonal Cycle", labelHi: "आगामी मौसमी चरण" },
      { value: "Long-Term Collaboration", labelHi: "दीर्घकालिक सहयोग" },
    ],
    submitLabel: "Send Partnership Enquiry",
    submitLabelHi: "साझेदारी अनुरोध भेजें",
  },
  contact: {
    code: "FORM // DIRECT CORRESPONDENCE",
    codeHi: "फ़ॉर्म // प्रत्यक्ष संदेश",
    defaultHeading: "Write to the foundation desk.",
    defaultHeadingHi: "संस्था को सीधे लिखें।",
    defaultDescription:
      "For general questions, community referrals, or direct correspondence with Shree Ganga Helping Hands Foundation.",
    defaultDescriptionHi:
      "सामान्य प्रश्नों, सामुदायिक संदर्भों या श्री गंगा हेल्पिंग हैंड्स फाउंडेशन से प्रत्यक्ष संवाद के लिए।",
    orgLabel: "City / Affiliation (Optional)",
    orgLabelHi: "शहर / संबद्धता (वैकल्पिक)",
    orgPlaceholder: "Optional city or organisation",
    orgPlaceholderHi: "वैकल्पिक शहर या संस्था",
    interestLabel: "Subject Category",
    interestLabelHi: "विषय श्रेणी",
    interestOptions: [
      { value: "General Foundation Enquiry", labelHi: "संस्था संबंधी सामान्य पूछताछ" },
      { value: "Community Initiatives & Support", labelHi: "सामुदायिक पहल एवं सहयोग" },
      { value: "Volunteering & Participation", labelHi: "स्वयंसेवा एवं सहभागिता" },
      { value: "Media & Press", labelHi: "मीडिया एवं प्रेस" },
    ],
    scopeLabel: "Preferred Response Mode",
    scopeLabelHi: "उत्तर प्राप्त करने का माध्यम",
    scopeOptions: [
      { value: "Email", labelHi: "ईमेल" },
      { value: "Phone / WhatsApp", labelHi: "फ़ोन / व्हाट्सऐप" },
    ],
    submitLabel: "Send Message",
    submitLabelHi: "संदेश भेजें",
  },
};

export function IntakeForm({ kind, heading, description }: IntakeFormProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const meta = formMeta[kind];
  const [values, setValues] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = isHi
        ? "कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।"
        : "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      nextErrors.email = isHi
        ? "कृपया एक मान्य ईमेल पता दर्ज करें।"
        : "Please enter a valid email address.";
    }

    if (values.phone.trim() && !/^[+\d\s()-]{7,18}$/.test(values.phone.trim())) {
      nextErrors.phone = isHi
        ? "कृपया मान्य फ़ोन नंबर दर्ज करें या खाली छोड़ दें।"
        : "Please enter a valid phone number or leave blank.";
    }

    if (kind !== "contact" && !values.organisationOrCity.trim()) {
      nextErrors.organisationOrCity = isHi
        ? `कृपया ${meta.orgLabelHi} दर्ज करें।`
        : `Please specify your ${meta.orgLabel.toLowerCase()}.`;
    }

    if (!values.interestArea) {
      nextErrors.interestArea = isHi
        ? "कृपया एक विकल्प चुनें।"
        : "Please choose an option.";
    }

    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = isHi
        ? "कृपया कम से कम 12 अक्षरों का संक्षिप्त संदेश लिखें।"
        : "Please add a brief note (at least 12 characters).";
    }

    if (!values.consent) {
      nextErrors.consent = isHi
        ? "समीक्षा के लिए कृपया सहमति की पुष्टि करें।"
        : "Please confirm consent so your enquiry can be reviewed.";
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

  const mailtoSubject = encodeURIComponent(
    `${values.interestArea || "Foundation Enquiry"} — ${values.fullName}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : "",
      values.organisationOrCity ? `City / Affiliation: ${values.organisationOrCity}` : "",
      values.availabilityOrScope ? `Preferred Response: ${values.availabilityOrScope}` : "",
      "",
      values.message,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div className="border-t border-ink/20 pt-8 sm:pt-10">
      <div className="border-b border-ink/12 pb-6 mb-8">
        <p className="type-meta text-ochre">{isHi ? meta.codeHi : meta.code}</p>
        <h2 className="mt-3 type-sub-heading text-2xl sm:text-3xl text-ink">
          {heading || (isHi ? meta.defaultHeadingHi : meta.defaultHeading)}
        </h2>
        <p className="mt-2 text-sm text-ink/70 leading-relaxed max-w-xl">
          {description ||
            (isHi ? meta.defaultDescriptionHi : meta.defaultDescription)}
        </p>
      </div>

      {submitted ? (
        <div
          role="status"
          className="border-l-2 border-river bg-stone/60 p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-river shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="type-sub-heading text-xl text-ink">
                {isHi
                  ? "आपका संदेश तैयार है"
                  : "Message prepared for direct email"}
              </h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                {isHi ? (
                  <>
                    धन्यवाद, <strong>{values.fullName}</strong>। नीचे दिए गए बटन से सीधे{" "}
                    <a
                      href={`mailto:shreegangahelpinghand@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="underline hover:text-earth"
                    >
                      shreegangahelpinghand@gmail.com
                    </a>{" "}
                    पर अपना संदेश भेजें या +91 9519500900 पर संपर्क करें।
                  </>
                ) : (
                  <>
                    Thank you, <strong>{values.fullName}</strong>. Click below to open your message directly in email to{" "}
                    <a
                      href={`mailto:shreegangahelpinghand@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="underline hover:text-earth"
                    >
                      shreegangahelpinghand@gmail.com
                    </a>
                    , or reach us via phone / WhatsApp at +91 9519500900.
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:shreegangahelpinghand@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="type-btn bg-earth px-5 py-2.5 text-paper hover:bg-ink transition-colors"
            >
              {isHi ? "ईमेल ऐप में भेजें" : "Open in Email App"}
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="type-btn border border-ink px-4 py-2.5 text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
            >
              {isHi ? "नया संदेश लिखें" : "Write Another Message"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${kind}-fullName`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "पूरा नाम *" : "Full Name *"}
              </label>
              <input
                id={`${kind}-fullName`}
                type="text"
                value={values.fullName}
                onChange={(e) =>
                  setValues({ ...values, fullName: e.target.value })
                }
                placeholder={isHi ? "आपका पूरा नाम" : "Your full name"}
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
                {isHi ? "ईमेल पता *" : "Email Address *"}
              </label>
              <input
                id={`${kind}-email`}
                type="email"
                value={values.email}
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
                placeholder="name@example.com"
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
                {isHi ? "फ़ोन नंबर (वैकल्पिक)" : "Phone Number (Optional)"}
              </label>
              <input
                id={`${kind}-phone`}
                type="tel"
                value={values.phone}
                onChange={(e) =>
                  setValues({ ...values, phone: e.target.value })
                }
                placeholder="+91 95195 00900"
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
                {isHi ? meta.orgLabelHi : meta.orgLabel}{" "}
                {kind !== "contact" ? "*" : ""}
              </label>
              <input
                id={`${kind}-org`}
                type="text"
                value={values.organisationOrCity}
                onChange={(e) =>
                  setValues({ ...values, organisationOrCity: e.target.value })
                }
                placeholder={isHi ? meta.orgPlaceholderHi : meta.orgPlaceholder}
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
                {isHi ? meta.interestLabelHi : meta.interestLabel} *
              </label>
              <select
                id={`${kind}-interest`}
                value={values.interestArea}
                onChange={(e) =>
                  setValues({ ...values, interestArea: e.target.value })
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              >
                <option value="">
                  {isHi ? "विकल्प चुनें" : "Select an option"}
                </option>
                {meta.interestOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {isHi ? opt.labelHi : opt.value}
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
                {isHi ? meta.scopeLabelHi : meta.scopeLabel}
              </label>
              <select
                id={`${kind}-scope`}
                value={values.availabilityOrScope}
                onChange={(e) =>
                  setValues({ ...values, availabilityOrScope: e.target.value })
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              >
                <option value="">
                  {isHi ? "प्राथमिकता चुनें" : "Select preference"}
                </option>
                {meta.scopeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {isHi ? opt.labelHi : opt.value}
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
              {isHi ? "संदेश *" : "Notes / Message *"}
            </label>
            <textarea
              id={`${kind}-message`}
              rows={4}
              value={values.message}
              onChange={(e) =>
                setValues({ ...values, message: e.target.value })
              }
              placeholder={
                isHi
                  ? "अपना संदेश, प्रश्न या विवरण यहाँ लिखें..."
                  : "Share your message, question, or details..."
              }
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
                {isHi
                  ? "मैं सहमत हूँ कि इस फ़ॉर्म में दी गई जानकारी का उपयोग श्री गंगा हेल्पिंग हैंड्स फाउंडेशन द्वारा मेरे संदेश का उत्तर देने के लिए किया जाएगा।"
                  : "I consent to Shree Ganga Helping Hands Foundation using the contact details provided here to review and respond to my message."}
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
              {isHi ? meta.submitLabelHi : meta.submitLabel}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

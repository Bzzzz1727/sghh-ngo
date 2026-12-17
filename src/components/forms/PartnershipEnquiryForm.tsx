"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  partnerCollaboratorTypes,
  proposedCollaborationAreas,
} from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface PartnershipEnquiryFormProps {
  id?: string;
  selectedOrgType?: string;
  onOrgTypeChange?: (orgType: string) => void;
}

interface PartnershipFormState {
  organisationOrIndividualName: string;
  contactPerson: string;
  email: string;
  phone: string;
  organisationType: string;
  proposedCollaboration: string;
  message: string;
  consent: boolean;
  /** Honeypot field — kept hidden from real users */
  website: string;
}

const initialState: PartnershipFormState = {
  organisationOrIndividualName: "",
  contactPerson: "",
  email: "",
  phone: "",
  organisationType: "",
  proposedCollaboration: "",
  message: "",
  consent: false,
  website: "",
};

const orgTypeOptions = partnerCollaboratorTypes.map((c) => c.label);

const collaborationLabelsHi: Record<
  (typeof proposedCollaborationAreas)[number],
  string
> = {
  "Community Initiatives": "सामुदायिक पहलें",
  "Educational Support": "शैक्षणिक सहयोग",
  "Awareness Campaigns": "जागरूकता अभियान",
  "Social Welfare Activities": "समाज कल्याण गतिविधियाँ",
  "Other Collaboration": "अन्य सहयोग",
};

export function PartnershipEnquiryForm({
  id = "partnership-enquiry",
  selectedOrgType,
  onOrgTypeChange,
}: PartnershipEnquiryFormProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [values, setValues] = useState<PartnershipFormState>(() => ({
    ...initialState,
    organisationType: selectedOrgType || "",
  }));
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof PartnershipFormState, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);
  const loadedAtRef = useRef<number>(0);

  const activeOrgType =
    selectedOrgType !== undefined ? selectedOrgType : values.organisationType;

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const validateClient = (): boolean => {
    const next: Partial<Record<keyof PartnershipFormState, string>> = {};

    if (
      !values.organisationOrIndividualName.trim() ||
      values.organisationOrIndividualName.trim().length < 2
    ) {
      next.organisationOrIndividualName = isHi
        ? "कृपया संस्था या व्यक्ति का नाम दर्ज करें।"
        : "Please enter the organisation or individual name.";
    }

    if (!values.contactPerson.trim() || values.contactPerson.trim().length < 2) {
      next.contactPerson = isHi
        ? "कृपया संपर्क व्यक्ति का नाम दर्ज करें।"
        : "Please enter the contact person's name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = isHi
        ? "कृपया एक मान्य ईमेल पता दर्ज करें।"
        : "Please enter a valid email address.";
    }

    const digitsOnly = values.phone.replace(/\D/g, "");
    if (
      !/^[+\d\s()-]{7,20}$/.test(values.phone.trim()) ||
      digitsOnly.length < 7 ||
      digitsOnly.length > 15
    ) {
      next.phone = isHi
        ? "कृपया एक मान्य फ़ोन नंबर दर्ज करें।"
        : "Please enter a valid phone number.";
    }

    if (
      !orgTypeOptions.includes(activeOrgType as (typeof orgTypeOptions)[number])
    ) {
      next.organisationType = isHi
        ? "कृपया संस्था का प्रकार चुनें।"
        : "Please select an organisation type.";
    }

    if (
      !proposedCollaborationAreas.includes(
        values.proposedCollaboration as (typeof proposedCollaborationAreas)[number]
      )
    ) {
      next.proposedCollaboration = isHi
        ? "कृपया प्रस्तावित सहयोग का क्षेत्र चुनें।"
        : "Please select the proposed area of collaboration.";
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = isHi
        ? "कृपया अपने प्रस्तावित सहयोग के बारे में संक्षिप्त संदेश लिखें (कम से कम 10 अक्षर)।"
        : "Please share a short message about your proposed collaboration (at least 10 characters).";
    }

    if (!values.consent) {
      next.consent = isHi
        ? "समीक्षा के लिए कृपया गोपनीयता सहमति की पुष्टि करें।"
        : "Please confirm consent so your enquiry can be reviewed.";
    }

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateClient()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organisationOrIndividualName:
            values.organisationOrIndividualName.trim(),
          contactPerson: values.contactPerson.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          organisationType: activeOrgType,
          proposedCollaboration: values.proposedCollaboration,
          message: values.message.trim(),
          consent: values.consent,
          website: values.website,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof PartnershipFormState, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            (isHi
              ? "आपका साझेदारी अनुरोध अभी भेजा नहीं जा सका। कृपया पुनः प्रयास करें या shreegangahelpinghand@gmail.com पर ईमेल करें।"
              : "We could not submit your partnership enquiry right now. Please try again or email shreegangahelpinghand@gmail.com.")
        );
        return;
      }

      setSubmittedOrg(values.organisationOrIndividualName.trim());
      setValues(initialState);
      onOrgTypeChange?.("");
      setFieldErrors({});
      loadedAtRef.current = Date.now();
    } catch {
      setSubmitError(
        isHi
          ? "नेटवर्क त्रुटि के कारण अनुरोध भेजा नहीं जा सका। कृपया अपना इंटरनेट जांचें या shreegangahelpinghand@gmail.com पर ईमेल करें।"
          : "A network error prevented your enquiry from being sent. Please check your connection or email shreegangahelpinghand@gmail.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedOrg(null);
    setSubmitError(null);
    setFieldErrors({});
    setValues(initialState);
    onOrgTypeChange?.("");
    loadedAtRef.current = Date.now();
  };

  return (
    <div id={id} className="border-t border-ink/20 pt-8 sm:pt-10 scroll-mt-24">
      <div className="border-b border-ink/12 pb-6 mb-8">
        <p className="type-meta text-river">
          {isHi ? "साझेदारी अनुरोध" : "PARTNERSHIP ENQUIRY"}
        </p>
        <h3 className="mt-3 type-sub-heading text-2xl sm:text-3xl text-ink">
          {isHi
            ? "आइए मिलकर बदलाव लाएँ।"
            : "Let's Create Change Together."}
        </h3>
        <p className="mt-2 text-sm text-ink/75 leading-relaxed max-w-xl">
          {isHi
            ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के साथ सहयोग के लिए अपनी संस्था का विवरण और प्रस्तावित क्षेत्र साझा करें।"
            : "Share your organisation's details and proposed area of collaboration with Shree Ganga Helping Hands Foundation."}
        </p>
      </div>

      {submittedOrg ? (
        <div
          role="status"
          className="border-l-2 border-river bg-stone/60 p-6 sm:p-8 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="h-5 w-5 text-river shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h4 className="type-sub-heading text-xl text-ink">
                {isHi
                  ? "साझेदारी अनुरोध प्राप्त हुआ"
                  : "Partnership enquiry received"}
              </h4>
              <p className="text-sm text-ink/80 leading-relaxed">
                {isHi ? (
                  <>
                    <strong>{submittedOrg}</strong> की ओर से संपर्क करने के लिए धन्यवाद। आपका अनुरोध सहेजा जा चुका है और{" "}
                    <a
                      href="mailto:shreegangahelpinghand@gmail.com"
                      className="underline decoration-ink/30 hover:text-earth"
                    >
                      shreegangahelpinghand@gmail.com
                    </a>{" "}
                    पर भेजा गया है।
                  </>
                ) : (
                  <>
                    Thank you for reaching out on behalf of{" "}
                    <strong>{submittedOrg}</strong>. Your enquiry has been saved and forwarded to our desk at{" "}
                    <a
                      href="mailto:shreegangahelpinghand@gmail.com"
                      className="underline decoration-ink/30 hover:text-earth"
                    >
                      shreegangahelpinghand@gmail.com
                    </a>
                    . We will respond shortly.
                  </>
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="type-btn border border-ink px-4 py-2.5 text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
          >
            {isHi ? "नया अनुरोध भेजें" : "Submit Another Enquiry"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Honeypot field for spam protection */}
          <div
            aria-hidden="true"
            className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
          >
            <label htmlFor={`${id}-website`}>Website</label>
            <input
              id={`${id}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) =>
                setValues({ ...values, website: e.target.value })
              }
            />
          </div>

          {submitError && (
            <div
              role="alert"
              className="border-l-2 border-ochre bg-stone/70 p-4 flex items-start gap-3"
            >
              <AlertCircle
                className="h-5 w-5 text-ochre shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm text-ink/85 leading-relaxed space-y-1">
                <p className="font-medium text-ink">
                  {isHi ? "अनुरोध भेजा नहीं जा सका" : "Unable to submit enquiry"}
                </p>
                <p>{submitError}</p>
              </div>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${id}-orgName`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi
                  ? "संस्था / व्यक्ति का नाम *"
                  : "Organisation / Individual Name *"}
              </label>
              <input
                id={`${id}-orgName`}
                type="text"
                autoComplete="organization"
                value={values.organisationOrIndividualName}
                onChange={(e) =>
                  setValues({
                    ...values,
                    organisationOrIndividualName: e.target.value,
                  })
                }
                placeholder={
                  isHi
                    ? "संस्था, विद्यालय या आपका नाम"
                    : "Organisation, institution, or your name"
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.organisationOrIndividualName && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.organisationOrIndividualName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${id}-contactPerson`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "संपर्क व्यक्ति *" : "Contact Person *"}
              </label>
              <input
                id={`${id}-contactPerson`}
                type="text"
                autoComplete="name"
                value={values.contactPerson}
                onChange={(e) =>
                  setValues({ ...values, contactPerson: e.target.value })
                }
                placeholder={
                  isHi ? "प्राथमिक संपर्क व्यक्ति का नाम" : "Full name of primary contact"
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.contactPerson && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.contactPerson}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${id}-email`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "ईमेल पता *" : "Email Address *"}
              </label>
              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
                placeholder="name@organisation.org"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${id}-phone`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "फ़ोन नंबर *" : "Phone Number *"}
              </label>
              <input
                id={`${id}-phone`}
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) =>
                  setValues({ ...values, phone: e.target.value })
                }
                placeholder="+91 95195 00900"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.phone && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${id}-orgType`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "संस्था का प्रकार *" : "Organisation Type *"}
              </label>
              <select
                id={`${id}-orgType`}
                value={activeOrgType}
                onChange={(e) => {
                  const nextType = e.target.value;
                  setValues({ ...values, organisationType: nextType });
                  setFieldErrors((prev) => ({
                    ...prev,
                    organisationType: undefined,
                  }));
                  onOrgTypeChange?.(nextType);
                }}
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              >
                <option value="">
                  {isHi ? "संस्था का प्रकार चुनें" : "Select organisation type"}
                </option>
                {partnerCollaboratorTypes.map((type) => (
                  <option key={type.id} value={type.label}>
                    {isHi ? type.labelHi : type.label}
                  </option>
                ))}
              </select>
              {fieldErrors.organisationType && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.organisationType}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${id}-collaboration`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "प्रस्तावित सहयोग *" : "Proposed Collaboration *"}
              </label>
              <select
                id={`${id}-collaboration`}
                value={values.proposedCollaboration}
                onChange={(e) => {
                  setValues({
                    ...values,
                    proposedCollaboration: e.target.value,
                  });
                  setFieldErrors((prev) => ({
                    ...prev,
                    proposedCollaboration: undefined,
                  }));
                }}
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              >
                <option value="">
                  {isHi ? "सहयोग का क्षेत्र चुनें" : "Select collaboration focus"}
                </option>
                {proposedCollaborationAreas.map((area) => (
                  <option key={area} value={area}>
                    {isHi ? collaborationLabelsHi[area] : area}
                  </option>
                ))}
              </select>
              {fieldErrors.proposedCollaboration && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.proposedCollaboration}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-message`}
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
            >
              {isHi ? "संदेश *" : "Message *"}
            </label>
            <textarea
              id={`${id}-message`}
              rows={4}
              value={values.message}
              onChange={(e) =>
                setValues({ ...values, message: e.target.value })
              }
              placeholder={
                isHi
                  ? "बताएँ कि आप सामुदायिक पहलों, शैक्षणिक सहयोग, जागरूकता अभियानों या समाज कल्याण गतिविधियों पर कैसे सहयोग करना चाहते हैं..."
                  : "Outline how you would like to collaborate with SGHHF on community initiatives, educational support, awareness campaigns, or social welfare activities..."
              }
              className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
            />
            {fieldErrors.message && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {fieldErrors.message}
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
              <span className="text-xs text-ink/75 leading-relaxed">
                {isHi
                  ? "मैं सहमति देता/देती हूँ कि इस फ़ॉर्म में दी गई जानकारी का उपयोग श्री गंगा हेल्पिंग हैंड्स फाउंडेशन द्वारा इस साझेदारी अनुरोध की समीक्षा और उत्तर देने के लिए किया जाएगा।"
                  : "I consent to Shree Ganga Helping Hands Foundation storing and using the information submitted in this form solely to review and respond to this partnership enquiry."}
              </span>
            </label>
            {fieldErrors.consent && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {fieldErrors.consent}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="type-btn inline-flex items-center justify-center gap-2 bg-earth px-8 py-4 text-paper transition-colors hover:bg-ink disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              {isSubmitting
                ? isHi
                  ? "अनुरोध भेजा जा रहा है..."
                  : "Sending Enquiry..."
                : isHi
                ? "साझेदारी अनुरोध भेजें"
                : "Send Partnership Enquiry"}
            </button>

            <span className="font-mono text-[11px] text-ink/55">
              {isHi ? "अथवा ईमेल करें: " : "Or write to "}
              <a
                href="mailto:shreegangahelpinghand@gmail.com"
                className="underline hover:text-earth"
              >
                shreegangahelpinghand@gmail.com
              </a>
            </span>
          </div>
        </form>
      )}
    </div>
  );
}

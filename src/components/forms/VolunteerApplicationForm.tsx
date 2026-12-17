"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { volunteerOpportunities } from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface VolunteerApplicationFormProps {
  id?: string;
  selectedArea?: string;
  onAreaChange?: (area: string) => void;
}

interface VolunteerFormState {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  preferredArea: string;
  skillsExperience: string;
  motivation: string;
  consent: boolean;
  /** Honeypot field — kept hidden from real users */
  website: string;
}

const initialState: VolunteerFormState = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  preferredArea: "",
  skillsExperience: "",
  motivation: "",
  consent: false,
  website: "",
};

const areaOptions = volunteerOpportunities.map((op) => op.title);

export function VolunteerApplicationForm({
  id = "volunteer-application",
  selectedArea,
  onAreaChange,
}: VolunteerApplicationFormProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [values, setValues] = useState<VolunteerFormState>(() => ({
    ...initialState,
    preferredArea: selectedArea || "",
  }));
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof VolunteerFormState, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const loadedAtRef = useRef<number>(0);

  const activeArea =
    selectedArea !== undefined ? selectedArea : values.preferredArea;

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const validateClient = (): boolean => {
    const next: Partial<Record<keyof VolunteerFormState, string>> = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = isHi
        ? "कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।"
        : "Please enter your full name (at least 2 characters).";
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

    if (!values.city.trim() || values.city.trim().length < 2) {
      next.city = isHi
        ? "कृपया अपना शहर दर्ज करें।"
        : "Please enter your city.";
    }

    if (!areaOptions.includes(activeArea as (typeof areaOptions)[number])) {
      next.preferredArea = isHi
        ? "कृपया स्वयंसेवा का अपना पसंदीदा क्षेत्र चुनें।"
        : "Please select your preferred area of volunteering.";
    }

    if (
      !values.skillsExperience.trim() ||
      values.skillsExperience.trim().length < 5
    ) {
      next.skillsExperience = isHi
        ? "कृपया अपने कौशल या अनुभव का उल्लेख करें (कम से कम 5 अक्षर)।"
        : "Please share your skills or experience (at least 5 characters).";
    }

    if (!values.motivation.trim() || values.motivation.trim().length < 10) {
      next.motivation = isHi
        ? "कृपया बताएँ कि आप स्वयंसेवा क्यों करना चाहते हैं (कम से कम 10 अक्षर)।"
        : "Please share why you would like to volunteer (at least 10 characters).";
    }

    if (!values.consent) {
      next.consent = isHi
        ? "आवेदन की समीक्षा के लिए कृपया गोपनीयता सहमति की पुष्टि करें।"
        : "Please confirm consent so your application can be reviewed.";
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
      const response = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          city: values.city.trim(),
          preferredArea: activeArea,
          skillsExperience: values.skillsExperience.trim(),
          motivation: values.motivation.trim(),
          consent: values.consent,
          website: values.website,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof VolunteerFormState, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            (isHi
              ? "आपका आवेदन अभी सबमिट नहीं हो सका। कृपया पुनः प्रयास करें या shreegangahelpinghand@gmail.com पर ईमेल करें।"
              : "We could not submit your application right now. Please try again or email shreegangahelpinghand@gmail.com.")
        );
        return;
      }

      setSubmittedName(values.fullName.trim());
      setValues(initialState);
      onAreaChange?.("");
      setFieldErrors({});
      loadedAtRef.current = Date.now();
    } catch {
      setSubmitError(
        isHi
          ? "नेटवर्क त्रुटि के कारण आवेदन भेजा नहीं जा सका। कृपया अपना इंटरनेट जांचें या shreegangahelpinghand@gmail.com पर ईमेल करें।"
          : "A network error prevented your application from being sent. Please check your connection or email shreegangahelpinghand@gmail.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedName(null);
    setSubmitError(null);
    setFieldErrors({});
    setValues(initialState);
    onAreaChange?.("");
    loadedAtRef.current = Date.now();
  };

  return (
    <div id={id} className="border-t border-ink/20 pt-8 sm:pt-10 scroll-mt-24">
      <div className="border-b border-ink/12 pb-6 mb-8">
        <p className="type-meta text-ochre">
          {isHi ? "स्वयंसेवक आवेदन" : "VOLUNTEER APPLICATION"}
        </p>
        <h2 className="mt-3 type-sub-heading text-2xl sm:text-3xl text-ink">
          {isHi ? "हमारे साथ स्वयंसेवा करें" : "Volunteer With Us"}
        </h2>
        <p className="mt-2 text-sm text-ink/75 leading-relaxed max-w-xl">
          {isHi
            ? "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के साथ स्वयंसेवक के रूप में जुड़ने के लिए नीचे अपना विवरण भरें।"
            : "Fill in your details below to apply as a volunteer with Shree Ganga Helping Hands Foundation."}
        </p>
      </div>

      {submittedName ? (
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
              <h3 className="type-sub-heading text-xl text-ink">
                {isHi
                  ? "स्वयंसेवक आवेदन प्राप्त हुआ"
                  : "Volunteer application received"}
              </h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                {isHi ? (
                  <>
                    धन्यवाद, <strong>{submittedName}</strong>। आपका आवेदन सुरक्षित रूप से सहेजा जा चुका है और{" "}
                    <a
                      href="mailto:shreegangahelpinghand@gmail.com"
                      className="underline decoration-ink/30 hover:text-earth"
                    >
                      shreegangahelpinghand@gmail.com
                    </a>{" "}
                    पर सूचित किया गया है।
                  </>
                ) : (
                  <>
                    Thank you, <strong>{submittedName}</strong>. Your application has been saved and forwarded to our volunteer desk at{" "}
                    <a
                      href="mailto:shreegangahelpinghand@gmail.com"
                      className="underline decoration-ink/30 hover:text-earth"
                    >
                      shreegangahelpinghand@gmail.com
                    </a>
                    . We will get back to you soon.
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
            {isHi ? "नया आवेदन भेजें" : "Submit Another Application"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Honeypot field for spam protection (hidden from human users) */}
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
                  {isHi ? "आवेदन सबमिट नहीं हो सका" : "Unable to submit application"}
                </p>
                <p>{submitError}</p>
              </div>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${id}-fullName`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "पूरा नाम *" : "Full Name *"}
              </label>
              <input
                id={`${id}-fullName`}
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) =>
                  setValues({ ...values, fullName: e.target.value })
                }
                placeholder={isHi ? "आपका पूरा नाम" : "Your full name"}
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.fullName && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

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
                placeholder="name@example.com"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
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

            <div>
              <label
                htmlFor={`${id}-city`}
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
              >
                {isHi ? "शहर *" : "City *"}
              </label>
              <input
                id={`${id}-city`}
                type="text"
                autoComplete="address-level2"
                value={values.city}
                onChange={(e) =>
                  setValues({ ...values, city: e.target.value })
                }
                placeholder={
                  isHi ? "जैसे: लखनऊ, उन्नाव, कानपुर" : "e.g. Lucknow, Unnao, Kanpur"
                }
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
              />
              {fieldErrors.city && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.city}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-preferredArea`}
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
            >
              {isHi
                ? "स्वयंसेवा का पसंदीदा क्षेत्र *"
                : "Preferred Area of Volunteering *"}
            </label>
            <select
              id={`${id}-preferredArea`}
              value={activeArea}
              onChange={(e) => {
                const area = e.target.value;
                setValues({ ...values, preferredArea: area });
                setFieldErrors((prev) => ({ ...prev, preferredArea: undefined }));
                onAreaChange?.(area);
              }}
              className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
            >
              <option value="">
                {isHi ? "स्वयंसेवा का क्षेत्र चुनें" : "Select a volunteering area"}
              </option>
              {volunteerOpportunities.map((op) => (
                <option key={op.id} value={op.title}>
                  {isHi ? op.titleHi : op.title}
                </option>
              ))}
            </select>
            {fieldErrors.preferredArea && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {fieldErrors.preferredArea}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${id}-skills`}
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
            >
              {isHi ? "कौशल या अनुभव *" : "Skills or Experience *"}
            </label>
            <textarea
              id={`${id}-skills`}
              rows={3}
              value={values.skillsExperience}
              onChange={(e) =>
                setValues({ ...values, skillsExperience: e.target.value })
              }
              placeholder={
                isHi
                  ? "अपने अनुभव या कौशल साझा करें—जैसे क्षेत्रीय कार्य, शिक्षण, आयोजन, ग्राफिक डिज़ाइन या लेखन..."
                  : "Share relevant experience—e.g., fieldwork, teaching, event organisation, graphic design, social media, or writing..."
              }
              className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
            />
            {fieldErrors.skillsExperience && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {fieldErrors.skillsExperience}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${id}-motivation`}
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75 mb-2"
            >
              {isHi
                ? "आप स्वयंसेवा क्यों करना चाहते हैं? *"
                : "Why Would You Like to Volunteer? *"}
            </label>
            <textarea
              id={`${id}-motivation`}
              rows={4}
              value={values.motivation}
              onChange={(e) =>
                setValues({ ...values, motivation: e.target.value })
              }
              placeholder={
                isHi
                  ? "बताएँ कि आप श्री गंगा हेल्पिंग हैंड्स फाउंडेशन से क्यों जुड़ना चाहते हैं..."
                  : "Tell us what draws you to Shree Ganga Helping Hands Foundation and how you hope to contribute..."
              }
              className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-ochre"
            />
            {fieldErrors.motivation && (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {fieldErrors.motivation}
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
                  ? "मैं सहमति देता/देती हूँ कि इस फ़ॉर्म में दी गई जानकारी का उपयोग श्री गंगा हेल्पिंग हैंड्स फाउंडेशन द्वारा मेरे स्वयंसेवक आवेदन की समीक्षा और उत्तर देने के लिए किया जाएगा।"
                  : "I consent to Shree Ganga Helping Hands Foundation storing and using the information submitted in this form solely to review and respond to my volunteer application."}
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
              className="type-btn inline-flex items-center justify-center gap-2 bg-ink px-8 py-4 text-paper transition-colors hover:bg-ochre disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              {isSubmitting
                ? isHi
                  ? "आवेदन भेजा जा रहा है..."
                  : "Submitting Application..."
                : isHi
                ? "स्वयंसेवक आवेदन भेजें"
                : "Submit Volunteer Application"}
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

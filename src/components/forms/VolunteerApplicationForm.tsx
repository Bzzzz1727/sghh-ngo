"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, FileText, Loader2, Paperclip, X } from "lucide-react";
import { volunteerOpportunities } from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";
import {
  PORTFOLIO_ACCEPT,
  RESUME_ACCEPT,
  formatFileSize,
  validateClientUploadFile,
  type UploadKind,
} from "@/lib/volunteerUploads";
import { FormConsentCheckbox } from "./FormConsentCheckbox";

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

type VolunteerFieldErrors = Partial<
  Record<keyof VolunteerFormState | UploadKind, string>
>;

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
  const [fieldErrors, setFieldErrors] = useState<VolunteerFieldErrors>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [portfolioFile, setPortfolioFile] = useState<File | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const loadedAtRef = useRef<number>(0);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const portfolioInputRef = useRef<HTMLInputElement | null>(null);

  const activeArea =
    selectedArea !== undefined ? selectedArea : values.preferredArea;

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const handleFileChange = (kind: UploadKind, file: File | null) => {
    if (!file) {
      if (kind === "resume") setResumeFile(null);
      else setPortfolioFile(null);
      setFieldErrors((prev) => ({ ...prev, [kind]: undefined }));
      return;
    }

    const error = validateClientUploadFile(file, kind, isHi);
    if (error) {
      if (kind === "resume") {
        setResumeFile(null);
        if (resumeInputRef.current) resumeInputRef.current.value = "";
      } else {
        setPortfolioFile(null);
        if (portfolioInputRef.current) portfolioInputRef.current.value = "";
      }
      setFieldErrors((prev) => ({ ...prev, [kind]: error }));
      return;
    }

    if (kind === "resume") setResumeFile(file);
    else setPortfolioFile(file);
    setFieldErrors((prev) => ({ ...prev, [kind]: undefined }));
  };

  const validateClient = (): boolean => {
    const next: VolunteerFieldErrors = {};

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

    if (resumeFile) {
      const err = validateClientUploadFile(resumeFile, "resume", isHi);
      if (err) next.resume = err;
    }

    if (portfolioFile) {
      const err = validateClientUploadFile(portfolioFile, "portfolio", isHi);
      if (err) next.portfolio = err;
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
      const formData = new FormData();
      formData.append("fullName", values.fullName.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("city", values.city.trim());
      formData.append("preferredArea", activeArea);
      formData.append("skillsExperience", values.skillsExperience.trim());
      formData.append("motivation", values.motivation.trim());
      formData.append("consent", String(values.consent));
      formData.append("website", values.website);
      formData.append("formLoadedAt", String(loadedAtRef.current));
      if (resumeFile) formData.append("resume", resumeFile);
      if (portfolioFile) formData.append("portfolio", portfolioFile);

      const response = await fetch("/api/volunteer", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: VolunteerFieldErrors;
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
      setResumeFile(null);
      setPortfolioFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = "";
      if (portfolioInputRef.current) portfolioInputRef.current.value = "";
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
    setResumeFile(null);
    setPortfolioFile(null);
    if (resumeInputRef.current) resumeInputRef.current.value = "";
    if (portfolioInputRef.current) portfolioInputRef.current.value = "";
    onAreaChange?.("");
    loadedAtRef.current = Date.now();
  };

  const uploadSpecs: {
    kind: UploadKind;
    inputRef: React.RefObject<HTMLInputElement | null>;
    accept: string;
    file: File | null;
    error?: string;
    label: string;
    helper: string;
  }[] = [
    {
      kind: "resume",
      inputRef: resumeInputRef,
      accept: RESUME_ACCEPT,
      file: resumeFile,
      error: fieldErrors.resume,
      label: isHi ? "रिज्यूमे / बायोडाटा (वैकल्पिक)" : "Resume / CV (Optional)",
      helper: isHi
        ? "स्वीकृत प्रारूप: केवल PDF (.pdf) · अधिकतम आकार: 2 MB"
        : "Accepted format: PDF (.pdf) only · Max size: 2 MB",
    },
    {
      kind: "portfolio",
      inputRef: portfolioInputRef,
      accept: PORTFOLIO_ACCEPT,
      file: portfolioFile,
      error: fieldErrors.portfolio,
      label: isHi
        ? "पोर्टफोलियो / कार्य-नमूने (वैकल्पिक)"
        : "Portfolio / Work Samples (Optional)",
      helper: isHi
        ? "स्वीकृत प्रारूप: PDF, JPG या PNG · अधिकतम आकार: 5 MB"
        : "Accepted formats: PDF, JPG, PNG · Max size: 5 MB",
    },
  ];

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
                  isHi ? "जैसे: लखनऊ, कानपुर, उत्तर प्रदेश" : "e.g. Lucknow, Kanpur, Uttar Pradesh"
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

          <div className="border-t border-ink/12 pt-6 space-y-5">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                {isHi
                  ? "सहायक दस्तावेज़ (वैकल्पिक)"
                  : "SUPPORTING DOCUMENTS (OPTIONAL)"}
              </p>
              <p className="text-xs text-ink/70 leading-relaxed">
                {isHi
                  ? "* चिह्नित फ़ील्ड आवश्यक हैं। रिज्यूमे और पोर्टफोलियो अपलोड वैकल्पिक हैं तथा केवल अधिकृत SGHHF पदाधिकारियों द्वारा समीक्षा हेतु उपयोग किए जाते हैं।"
                  : "Fields marked * are required. Resume and portfolio uploads are optional and are accessed only by authorised SGHHF personnel for reviewing your application."}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {uploadSpecs.map((spec) => (
                <div
                  key={spec.kind}
                  className="border border-ink/20 bg-stone/35 p-4 space-y-3"
                >
                  <div>
                    <label
                      htmlFor={`${id}-${spec.kind}`}
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/85"
                    >
                      {spec.label}
                    </label>
                    <p className="mt-1 font-mono text-[10px] text-ink/60">
                      {spec.helper}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label
                      htmlFor={`${id}-${spec.kind}`}
                      className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ochre hover:text-ochre transition-colors cursor-pointer"
                    >
                      {spec.kind === "resume" ? (
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {spec.file
                          ? isHi
                            ? "फ़ाइल बदलें"
                            : "Change File"
                          : isHi
                          ? "फ़ाइल चुनें"
                          : "Choose File"}
                      </span>
                    </label>
                    <input
                      ref={spec.inputRef}
                      id={`${id}-${spec.kind}`}
                      name={spec.kind}
                      type="file"
                      accept={spec.accept}
                      onChange={(e) =>
                        handleFileChange(spec.kind, e.target.files?.[0] ?? null)
                      }
                      className="sr-only"
                    />
                  </div>

                  {spec.file && (
                    <div className="flex items-center justify-between gap-2 border border-ink/15 bg-paper px-3 py-2 text-xs text-ink">
                      <span className="truncate font-mono text-[11px]">
                        {spec.file.name} ({formatFileSize(spec.file.size)})
                      </span>
                      <button
                        type="button"
                        onClick={() => handleFileChange(spec.kind, null)}
                        aria-label={
                          isHi
                            ? `${spec.label} हटाएँ`
                            : `Remove ${spec.label}`
                        }
                        className="text-ink/55 hover:text-earth p-0.5 shrink-0 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {spec.error && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 font-mono text-[11px] text-ochre"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {spec.error}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <FormConsentCheckbox
            id={`${id}-consent`}
            checked={values.consent}
            onChange={(checked) => {
              setValues({ ...values, consent: checked });
              if (checked) {
                setFieldErrors((prev) => ({ ...prev, consent: undefined }));
              }
            }}
            error={fieldErrors.consent}
            isHi={isHi}
          />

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

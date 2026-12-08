"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ShieldCheck,
} from "lucide-react";
import { donationBankDetails, siteIdentity } from "@/data/siteContent";
import { DocumentaryPlate } from "@/components/editorial/DocumentaryPlate";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/components/layout/ScriptProvider";

const PRESET_AMOUNTS = [1500, 3000, 5000, 15000] as const;

type PaymentTab = "bank" | "upi" | "prototype";

interface DonorFormState {
  fullName: string;
  email: string;
  phone: string;
  consent: boolean;
}

const initialDonorState: DonorFormState = {
  fullName: "",
  email: "",
  phone: "",
  consent: false,
};

export function DonateExperience() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  // Donation amount state
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(3000);
  const [customAmountInput, setCustomAmountInput] = useState("3000");

  // Payment method tab state
  const [paymentTab, setPaymentTab] = useState<PaymentTab>("bank");

  // Copy state for verified bank details
  const [copiedField, setCopiedField] = useState<"account" | "ifsc" | null>(
    null
  );

  // Prototype donor acknowledgement form state
  const [donor, setDonor] = useState<DonorFormState>(initialDonorState);
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof DonorFormState | "amount", string>>
  >({});
  const [prototypeRecorded, setPrototypeRecorded] = useState(false);

  const numericAmount =
    selectedPreset === "custom"
      ? Number(customAmountInput) || 0
      : selectedPreset;

  const formattedAmount =
    numericAmount > 0
      ? `₹${numericAmount.toLocaleString("en-IN")}`
      : "₹0";

  const handleSelectPreset = (amt: number) => {
    setSelectedPreset(amt);
    setCustomAmountInput(String(amt));
    setFormErrors((prev) => ({ ...prev, amount: undefined }));
  };

  const handleCustomAmountChange = (val: string) => {
    setSelectedPreset("custom");
    setCustomAmountInput(val);
    setFormErrors((prev) => ({ ...prev, amount: undefined }));
  };

  const handleCopy = async (value: string, field: "account" | "ifsc") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const validatePrototype = (): boolean => {
    const next: Partial<Record<keyof DonorFormState | "amount", string>> = {};

    if (!numericAmount || numericAmount < 100) {
      next.amount = isHi
        ? "कृपया कम से कम ₹100 की राशि चुनें या दर्ज करें।"
        : "Please select or enter an amount of at least ₹100.";
    }
    if (!donor.fullName.trim() || donor.fullName.trim().length < 2) {
      next.fullName = isHi
        ? "कृपया अपना पूरा नाम दर्ज करें।"
        : "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donor.email.trim())) {
      next.email = isHi
        ? "कृपया एक मान्य ईमेल पता दर्ज करें।"
        : "Please enter a valid email address.";
    }
    if (
      donor.phone.trim() &&
      !/^[+\d\s()-]{7,18}$/.test(donor.phone.trim())
    ) {
      next.phone = isHi
        ? "कृपया मान्य फ़ोन नंबर दर्ज करें या खाली छोड़ दें।"
        : "Please enter a valid phone number or leave blank.";
    }
    if (!donor.consent) {
      next.consent = isHi
        ? "आगे बढ़ने के लिए कृपया गोपनीयता और सहमति की पुष्टि करें।"
        : "Please confirm consent and privacy acknowledgement to proceed.";
    }

    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePrototypeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePrototype()) return;
    setPrototypeRecorded(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const { verified, editablePlaceholders } = donationBankDetails;

  const heroLines = isHi
    ? ["थोड़ा सा सहयोग।", "बड़ा सकारात्मक बदलाव।"]
    : ["GIVE A LITTLE.", "CHANGE A LOT."];

  const transparencyLinks = [
    {
      index: "01",
      title: isHi ? "वार्षिक रिपोर्ट" : "Annual Reports",
      note: isHi
        ? "प्रकाशित वार्षिक गतिविधि और ऑडिट अभिलेखागार।"
        : "Dedicated public archive for audited financial and activity statements.",
      href: "/annual-reports",
      cta: isHi ? "रिपोर्ट देखें" : "View Archive",
    },
    {
      index: "02",
      title: isHi ? "वित्तीय पारदर्शिता" : "Financial Transparency",
      note: isHi
        ? "निधि आवंटन ढाँचा और संस्थागत अभिलेख स्थिति।"
        : "Stewardship framework and pending audited allocation structure.",
      href: "/support-us",
      cta: isHi ? "विवरण पढ़ें" : "Read Stewardship",
    },
    {
      index: "03",
      title: isHi ? "संपर्क जानकारी" : "Contact Information",
      note: isHi
        ? "स्थानांतरण रसीद या पुष्टि के लिए सीधे संपर्क करें।"
        : "Reach the foundation desk directly for transfer receipts or queries.",
      href: "/contact",
      cta: isHi ? "संपर्क करें" : "Contact Desk",
    },
    {
      index: "04",
      title: isHi ? "गोपनीयता एवं शर्तें" : "Privacy & Data Policy",
      note: isHi
        ? "दाता विवरण और सहमति संबंधी नीति ढाँचा।"
        : "How donor contact information and consent are handled.",
      href: "/privacy-policy",
      cta: isHi ? "नीति देखें" : "Privacy Policy",
    },
  ];

  return (
    <div className="bg-[#F8F7F3] text-[#171717]">
      {/* =====================================================================
       * SECTION 1 — HERO
       * ===================================================================== */}
      <section className="bg-[#F8F7F3] pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-[#171717]/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#478F8C] mb-6 sm:mb-8">
            {isHi ? "हमारे कार्य का समर्थन करें" : "SUPPORT OUR WORK"}
          </p>

          <KineticText
            as="h1"
            lines={heroLines}
            highlightLineIndex={1}
            highlightColorClass="text-[#B96F35]"
            className="type-hero text-[#171717] max-w-5xl"
            immediate
            splitWords
          />

          <div className="mt-10 sm:mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="lg:col-span-6 type-lead text-base sm:text-xl text-[#171717]/80 max-w-xl">
              {isHi
                ? "हर योगदान ज़मीनी सामुदायिक पहलों, स्वयंसेवकों के प्रयासों और परिवारों तक सीधे सहयोग को निरंतर बनाए रखने में मदद करता है।"
                : "Every contribution sustains community-led fieldwork, supports local volunteers, and helps keep essential care moving directly to the families who need it."}
            </p>

            <div className="lg:col-span-6 flex flex-wrap items-center gap-4 lg:justify-end">
              <button
                type="button"
                onClick={() => scrollToSection("donate-options")}
                className="group type-btn inline-flex items-center gap-2.5 rounded-[2px] bg-[#B96F35] px-7 py-4 text-[#F8F7F3] transition-colors hover:bg-[#9C5A28] cursor-pointer"
              >
                <span>{isHi ? "अभी सहयोग करें" : "Donate Now"}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("bank-details")}
                className="type-btn inline-flex items-center gap-2 rounded-[2px] border border-[#171717]/25 px-6 py-4 text-[#171717] transition-colors hover:border-[#B96F35] hover:text-[#B96F35] cursor-pointer"
              >
                {isHi ? "बैंक विवरण देखें" : "Verified Bank Details"}
              </button>
            </div>
          </div>

          <div className="mt-14 sm:mt-20">
            <DocumentaryPlate
              code="PLATE D1 / COMMUNITY SUPPORT"
              aspect="16:9 Documentary Frame"
              aspectClass="aspect-[16/9]"
              caption={
                isHi
                  ? "[छायाचित्र प्लेसहोल्डर: संस्था के वास्तविक सामुदायिक कार्य का प्रामाणिक छायाचित्र यहाँ जोड़ें।]"
                  : "[PHOTOGRAPH PLACEHOLDER: Replace with an authentic wide documentary photograph showing SGHHF community work.]"
              }
              locationMeta="[Unnao, Uttar Pradesh · SGHHF]"
              tone="sand"
              preload
              immediateReveal
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 2 — DONATION OPTIONS
       * ===================================================================== */}
      <section
        id="donate-options"
        className="bg-[#F8F7F3] py-20 sm:py-28 border-b border-[#171717]/12 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* Left Column: Heading + Cadence Notice */}
              <div className="lg:col-span-5 space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#478F8C]">
                  {isHi ? "01 // सहयोग विकल्प" : "01 // CONTRIBUTION AMOUNT"}
                </p>
                <h2 className="type-section-heading text-[#171717]">
                  {isHi
                    ? "आप किस प्रकार सहयोग करना चाहेंगे?"
                    : "HOW WOULD YOU LIKE TO HELP?"}
                </h2>
                <p className="type-body text-base text-[#171717]/75 max-w-md">
                  {isHi
                    ? "एक राशि चुनें या अपनी इच्छानुसार राशि दर्ज करें। वर्तमान में केवल एक-मुश्त प्रत्यक्ष सहयोग उपलब्ध है।"
                    : "Choose a suggested contribution or enter a custom amount in INR. Selecting an amount updates your transfer reference below."}
                </p>

                {/* Honest cadence statement: only one-time is currently supported */}
                <div className="border-l-2 border-[#478F8C] pl-4 py-1 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#478F8C]">
                    {isHi ? "एक-मुश्त सहयोग" : "ONE-TIME CONTRIBUTION"}
                  </p>
                  <p className="text-xs text-[#171717]/70 leading-relaxed">
                    {isHi
                      ? "मासिक आवर्ती भुगतान (Recurring) लाइव पेमेंट गेटवे जुड़ने के बाद उपलब्ध होगा।"
                      : "Recurring monthly donations are not yet enabled—live recurring mandates will open once an online payment gateway is connected."}
                  </p>
                </div>
              </div>

              {/* Right Column: Clean Rectangular Amount Selectors & Custom Input */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/65">
                    {isHi
                      ? "राशि चुनें (INR)"
                      : "Select Contribution Amount (INR)"}
                  </span>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {PRESET_AMOUNTS.map((amt) => {
                      const active = selectedPreset === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => handleSelectPreset(amt)}
                          aria-pressed={active}
                          className={`rounded-[2px] border py-5 px-4 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[#B96F35] bg-[#B96F35] text-[#F8F7F3]"
                              : "border-[#171717]/20 bg-[#F8F7F3] text-[#171717] hover:border-[#171717]"
                          }`}
                        >
                          <span className="block font-display font-bold text-xl sm:text-2xl tracking-[-0.02em]">
                            ₹{amt.toLocaleString("en-IN")}
                          </span>
                          <span
                            className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] ${
                              active ? "text-[#F8F7F3]/80" : "text-[#171717]/50"
                            }`}
                          >
                            {isHi ? "एक-मुश्त" : "One-time"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Amount Input */}
                <div className="space-y-2.5">
                  <label
                    htmlFor="donate-custom-amount"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/65"
                  >
                    {isHi
                      ? "या अपनी राशि दर्ज करें (INR)"
                      : "Or Enter Custom Amount (INR)"}
                  </label>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-4 font-display font-semibold text-lg text-[#171717]/60"
                    >
                      ₹
                    </span>
                    <input
                      id="donate-custom-amount"
                      type="number"
                      min={100}
                      step={50}
                      value={customAmountInput}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      className="w-full rounded-[2px] border border-[#171717]/25 bg-[#F8F7F3] py-4 pl-10 pr-4 font-display font-semibold text-xl text-[#171717] focus:border-[#B96F35]"
                    />
                  </div>
                  {formErrors.amount && (
                    <p className="flex items-center gap-1.5 font-mono text-[11px] text-[#B96F35]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {formErrors.amount}
                    </p>
                  )}
                </div>

                {/* Live Selection Strip + Continue Action */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#171717]/12 pt-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#171717]/55">
                      {isHi ? "चयनित सहयोग राशि" : "Selected Contribution"}
                    </p>
                    <p className="font-display font-bold text-3xl text-[#171717]">
                      {formattedAmount}{" "}
                      <span className="font-mono text-xs font-normal uppercase tracking-[0.14em] text-[#478F8C]">
                        INR · {isHi ? "एक-मुश्त" : "One-time"}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection("payment-methods")}
                    className="group type-btn inline-flex items-center justify-center gap-2.5 rounded-[2px] bg-[#171717] px-6 py-4 text-[#F8F7F3] transition-colors hover:bg-[#B96F35] cursor-pointer"
                  >
                    <span>
                      {isHi ? "भुगतान विकल्प चुनें" : "Proceed to Payment Options"}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 3 & 5 — PAYMENT INTERFACE (SPLIT LAYOUT) + DONOR INFORMATION
       * ===================================================================== */}
      <section
        id="payment-methods"
        className="bg-[#F8F7F3] py-20 sm:py-28 border-b border-[#171717]/12 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 space-y-4 max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B96F35]">
                {isHi ? "02 // भुगतान के माध्यम" : "02 // PAYMENT & ACKNOWLEDGEMENT"}
              </p>
              <h2 className="type-section-heading text-[#171717]">
                {isHi
                  ? "सत्यापित माध्यम से सहयोग पूरा करें।"
                  : "Complete your contribution securely."}
              </h2>
            </div>

            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* LEFT: Payment Method Selector & Interactive Interface */}
              <div className="lg:col-span-7 space-y-8">
                {/* Rectangular Payment Method Tabs */}
                <div
                  role="tablist"
                  aria-label="Payment methods"
                  className="grid sm:grid-cols-3 border border-[#171717]/20"
                >
                  {(
                    [
                      {
                        id: "bank" as const,
                        label: isHi ? "बैंक ट्रांसफ़र" : "Direct Bank Transfer",
                        tag: isHi ? "सत्यापित" : "Verified",
                      },
                      {
                        id: "upi" as const,
                        label: "UPI",
                        tag: isHi ? "सत्यापन लंबित" : "Pending QR",
                      },
                      {
                        id: "prototype" as const,
                        label: isHi ? "रसीद / संकल्प फ़ॉर्म" : "Pledge Record",
                        tag: isHi ? "प्रोटोटाइप" : "Prototype",
                      },
                    ] as const
                  ).map((tab) => {
                    const active = paymentTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setPaymentTab(tab.id)}
                        className={`px-4 py-4 text-left border-b sm:border-b-0 sm:border-r last:border-b-0 last:sm:border-r-0 border-[#171717]/15 transition-colors cursor-pointer ${
                          active
                            ? "bg-[#171717] text-[#F8F7F3]"
                            : "bg-[#F8F7F3] text-[#171717]/75 hover:bg-[#E9E4D9]/50"
                        }`}
                      >
                        <span className="block font-sans font-semibold text-sm">
                          {tab.label}
                        </span>
                        <span
                          className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] ${
                            active ? "text-[#B96F35]" : "text-[#478F8C]"
                          }`}
                        >
                          {tab.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: DIRECT BANK TRANSFER */}
                {paymentTab === "bank" && (
                  <div className="border-t border-[#171717]/15 pt-8 space-y-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="type-sub-heading text-2xl text-[#171717]">
                        {isHi
                          ? "NEFT / IMPS / RTGS द्वारा प्रत्यक्ष बैंक हस्तांतरण"
                          : "Direct NEFT / IMPS / RTGS Transfer"}
                      </h3>
                      <span className="font-mono text-xs text-[#478F8C]">
                        {formattedAmount}
                      </span>
                    </div>

                    <p className="type-body text-sm sm:text-base text-[#171717]/75">
                      {isHi
                        ? "नीचे दिए गए पंजाब नेशनल बैंक के सत्यापित विवरण का उपयोग करके अपने बैंकिंग ऐप से सीधे हस्तांतरण करें। स्थानांतरण के बाद आप रसीद हेतु अपना विवरण संपर्क पृष्ठ पर साझा कर सकते हैं।"
                        : "Use the verified Punjab National Bank details in the Bank Details section below from your banking app or branch. No online payment is collected on this website without a live payment gateway."}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => scrollToSection("bank-details")}
                        className="type-btn inline-flex items-center gap-2 rounded-[2px] bg-[#B96F35] px-6 py-3.5 text-[#F8F7F3] hover:bg-[#9C5A28] transition-colors cursor-pointer"
                      >
                        {isHi ? "बैंक विवरण कॉपी करें" : "Jump to Bank Details"}
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentTab("prototype")}
                        className="type-btn inline-flex items-center gap-2 rounded-[2px] border border-[#171717]/25 px-5 py-3.5 text-[#171717] hover:border-[#B96F35] hover:text-[#B96F35] transition-colors cursor-pointer"
                      >
                        {isHi
                          ? "स्थानांतरण सूचना / संकल्प दर्ज करें"
                          : "Record Transfer / Pledge Note"}
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB 2: UPI (Strictly withheld until verified QR is supplied) */}
                {paymentTab === "upi" && (
                  <div className="border-t border-[#171717]/15 pt-8 space-y-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B96F35]">
                      {isHi
                        ? "आधिकारिक UPI QR सत्यापन लंबित"
                        : "OFFICIAL UPI QR — PENDING VERIFICATION"}
                    </p>
                    <h3 className="type-sub-heading text-2xl text-[#171717]">
                      {isHi
                        ? "संस्था द्वारा सत्यापित UPI QR की प्रतीक्षा"
                        : "Official UPI QR will appear once supplied and verified."}
                    </h3>
                    <p className="type-body text-sm sm:text-base text-[#171717]/75">
                      {isHi
                        ? "सुरक्षा और पारदर्शिता के लिए कोई अनधिकृत या अस्थायी QR कोड यहाँ प्रदर्शित नहीं किया गया है। कृपया अभी के लिए नीचे दिए गए सत्यापित बैंक खाते का उपयोग करें।"
                        : "To protect donors, no placeholder or unverified UPI QR code is displayed. Please use the verified Punjab National Bank account details below until SGHHF supplies its verified UPI QR image."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPaymentTab("bank")}
                      className="type-btn inline-flex items-center gap-2 rounded-[2px] border border-[#171717]/30 px-5 py-3 text-[#171717] hover:border-[#B96F35] hover:text-[#B96F35] transition-colors cursor-pointer"
                    >
                      {isHi
                        ? "सत्यापित बैंक हस्तांतरण पर जाएँ"
                        : "Use Verified Bank Transfer"}
                    </button>
                  </div>
                )}

                {/* TAB 3: SECTION 5 — DONOR INFORMATION (PROTOTYPE PLEDGE RECORDER) */}
                {paymentTab === "prototype" && (
                  <div className="border-t border-[#171717]/15 pt-8 space-y-6">
                    <div className="border-l-2 border-[#B96F35] pl-4 py-1 space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B96F35]">
                        {isHi
                          ? "प्रोटोटाइप सूचना — कोई ऑनलाइन भुगतान नहीं"
                          : "PROTOTYPE INTERFACE — NO PAYMENT PROCESSED"}
                      </p>
                      <p className="text-xs text-[#171717]/70 leading-relaxed">
                        {isHi
                          ? "यह फ़ॉर्म केवल दाता विवरण और संकल्प पूर्वावलोकन दर्ज करता है। लाइव ऑनलाइन गेटवे अभी जुड़ा नहीं है।"
                          : "No live payment gateway is connected. Submitting this form prepares a local pledge record only and does not process money."}
                      </p>
                    </div>

                    {prototypeRecorded ? (
                      <div
                        role="status"
                        className="border-l-2 border-[#478F8C] bg-[#E9E4D9]/55 p-6 space-y-4"
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            className="h-5 w-5 text-[#478F8C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="space-y-1.5">
                            <h3 className="type-sub-heading text-xl text-[#171717]">
                              {isHi
                                ? "संकल्प पूर्वावलोकन दर्ज (कोई भुगतान संसाधित नहीं हुआ)"
                                : "Pledge preview recorded — no payment has been processed"}
                            </h3>
                            <p className="text-sm text-[#171717]/80 leading-relaxed">
                              {donor.fullName} ({donor.email}
                              {donor.phone.trim() ? ` · ${donor.phone}` : ""}) —{" "}
                              <strong>{formattedAmount}</strong>{" "}
                              {isHi
                                ? "(एक-मुश्त)। सहयोग पूरा करने के लिए कृपया नीचे दिए गए पंजाब नेशनल बैंक के सत्यापित विवरण का उपयोग कर NEFT/IMPS से हस्तांतरण करें।"
                                : "(One-time). To complete your contribution, transfer via NEFT/IMPS using the verified Punjab National Bank details below."}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPrototypeRecorded(false)}
                          className="type-btn rounded-[2px] border border-[#171717]/30 px-4 py-2.5 text-[#171717] hover:border-[#B96F35] hover:text-[#B96F35] transition-colors cursor-pointer"
                        >
                          {isHi ? "विवरण बदलें" : "Edit Pledge Details"}
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={handlePrototypeSubmit}
                        noValidate
                        className="space-y-5"
                      >
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="donor-full-name"
                              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/75 mb-2"
                            >
                              {isHi ? "पूरा नाम *" : "Full Name *"}
                            </label>
                            <input
                              id="donor-full-name"
                              type="text"
                              value={donor.fullName}
                              onChange={(e) =>
                                setDonor({ ...donor, fullName: e.target.value })
                              }
                              placeholder={isHi ? "आपका पूरा नाम" : "Your full name"}
                              className="w-full rounded-[2px] border border-[#171717]/20 bg-[#F8F7F3] px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#B96F35]"
                            />
                            {formErrors.fullName && (
                              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#B96F35]">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                {formErrors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="donor-email-input"
                              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/75 mb-2"
                            >
                              {isHi ? "ईमेल पता *" : "Email Address *"}
                            </label>
                            <input
                              id="donor-email-input"
                              type="email"
                              value={donor.email}
                              onChange={(e) =>
                                setDonor({ ...donor, email: e.target.value })
                              }
                              placeholder="name@example.org"
                              className="w-full rounded-[2px] border border-[#171717]/20 bg-[#F8F7F3] px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#B96F35]"
                            />
                            {formErrors.email && (
                              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#B96F35]">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                {formErrors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="donor-phone-input"
                            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/75 mb-2"
                          >
                            {isHi
                              ? "फ़ोन नंबर (वैकल्पिक)"
                              : "Phone Number (Optional)"}
                          </label>
                          <input
                            id="donor-phone-input"
                            type="tel"
                            value={donor.phone}
                            onChange={(e) =>
                              setDonor({ ...donor, phone: e.target.value })
                            }
                            placeholder="+91 00000 00000"
                            className="w-full rounded-[2px] border border-[#171717]/20 bg-[#F8F7F3] px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#B96F35]"
                          />
                          {formErrors.phone && (
                            <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#B96F35]">
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              {formErrors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={donor.consent}
                              onChange={(e) =>
                                setDonor({
                                  ...donor,
                                  consent: e.target.checked,
                                })
                              }
                              className="mt-1 h-4 w-4 accent-[#B96F35]"
                            />
                            <span className="text-xs text-[#171717]/75 leading-relaxed">
                              {isHi ? (
                                <>
                                  मैं समझता/समझती हूँ कि यह एक संकल्प पूर्वावलोकन है और मैं{" "}
                                  <Link
                                    href="/privacy-policy"
                                    className="underline hover:text-[#B96F35]"
                                  >
                                    गोपनीयता नीति
                                  </Link>{" "}
                                  के अनुसार संपर्क हेतु सहमत हूँ।
                                </>
                              ) : (
                                <>
                                  I understand this prototype records a
                                  contribution intent only (no live charge) and
                                  agree to follow-up under the{" "}
                                  <Link
                                    href="/privacy-policy"
                                    className="underline hover:text-[#B96F35]"
                                  >
                                    Privacy Policy
                                  </Link>
                                  .
                                </>
                              )}
                            </span>
                          </label>
                          {formErrors.consent && (
                            <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#B96F35]">
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              {formErrors.consent}
                            </p>
                          )}
                        </div>

                        <button
                          type="submit"
                          className="type-btn w-full rounded-[2px] bg-[#171717] py-4 text-[#F8F7F3] transition-colors hover:bg-[#B96F35] cursor-pointer"
                        >
                          {isHi
                            ? `संकल्प दर्ज करें — ${formattedAmount} (प्रोटोटाइप)`
                            : `Record Pledge Summary — ${formattedAmount} (Prototype)`}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* RIGHT: Supporting Information & Stewardship Summary */}
              <aside className="lg:col-span-5 bg-[#E9E4D9]/75 p-7 sm:p-10 space-y-6">
                <div className="flex items-center justify-between border-b border-[#171717]/12 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#478F8C]">
                    {isHi ? "सहयोग सारांश" : "CONTRIBUTION SUMMARY"}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#171717]/55">
                    SGHHF
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717]/60">
                    {isHi ? "राशि एवं आवृत्ति" : "Amount & Cadence"}
                  </p>
                  <p className="font-display font-bold text-4xl text-[#171717]">
                    {formattedAmount}
                  </p>
                  <p className="font-mono text-xs text-[#B96F35]">
                    {isHi ? "एक-मुश्त प्रत्यक्ष सहयोग" : "One-Time Direct Support"}
                  </p>
                </div>

                <div className="border-t border-[#171717]/12 pt-5 space-y-3 text-sm text-[#171717]/80 leading-relaxed">
                  <p>
                    {isHi
                      ? "1. अभी के लिए प्रत्यक्ष बैंक हस्तांतरण (PNB) ही सत्यापित भुगतान माध्यम है।"
                      : "1. Direct bank transfer to the verified Punjab National Bank account below is currently active."}
                  </p>
                  <p>
                    {isHi
                      ? "2. ऑनलाइन गेटवे (Razorpay/Stripe) एकीकरण के बाद डिजिटल रसीद स्वतः उपलब्ध होगी।"
                      : "2. Automated online payment gateway checkout is not yet configured on this site."}
                  </p>
                  <p>
                    {isHi
                      ? "3. असत्यापित कर-छूट (80G) दावे संस्थागत पुष्टि तक जानबूझकर नहीं जोड़े गए हैं।"
                      : "3. Tax-exemption (80G) or registration claims remain omitted until official documentation is verified."}
                  </p>
                </div>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 4 — VERIFIED BANK DETAILS
       * ===================================================================== */}
      <section
        id="bank-details"
        className="bg-[#E9E4D9]/55 py-20 sm:py-28 border-b border-[#171717]/12 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#478F8C]">
                  {isHi ? "03 // बैंक विवरण" : "03 // VERIFIED BANK DETAILS"}
                </p>
                <h2 className="type-section-heading text-[#171717]">
                  {isHi ? "प्रत्यक्ष बैंक खाता।" : "Direct Bank Transfer."}
                </h2>
                <p className="type-body text-sm sm:text-base text-[#171717]/75">
                  {isHi
                    ? donationBankDetails.verifiedNoticeHi
                    : donationBankDetails.verifiedNotice}
                </p>
              </div>

              <div className="lg:col-span-8">
                <dl className="divide-y divide-[#171717]/15 border-y border-[#171717]/15">
                  <div className="py-6 grid sm:grid-cols-12 gap-2 items-baseline">
                    <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/55">
                      Bank Name
                    </dt>
                    <dd className="sm:col-span-8 font-display font-semibold text-xl sm:text-2xl text-[#171717]">
                      {verified.bankName}
                    </dd>
                  </div>

                  <div className="py-6 grid sm:grid-cols-12 gap-2 items-baseline">
                    <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/55">
                      Branch
                    </dt>
                    <dd className="sm:col-span-8 font-display font-semibold text-xl sm:text-2xl text-[#171717]">
                      {verified.branch}
                    </dd>
                  </div>

                  <div className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/55">
                        Account Number
                      </dt>
                      <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tracking-wider text-[#171717] select-all">
                        {verified.accountNumber}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(verified.accountNumber, "account")
                      }
                      aria-label="Copy Punjab National Bank account number"
                      className="type-btn inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#171717] px-5 py-3 text-[#F8F7F3] hover:bg-[#B96F35] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedField === "account" ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {isHi ? "कॉपी किया गया" : "Copied"}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {isHi ? "खाता संख्या कॉपी करें" : "Copy Account No."}
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/55">
                        IFSC Code
                      </dt>
                      <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tracking-wider text-[#171717] select-all">
                        {verified.ifscCode}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(verified.ifscCode, "ifsc")}
                      aria-label="Copy IFSC code PUNB0059000"
                      className="type-btn inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#171717]/30 px-5 py-3 text-[#171717] hover:border-[#B96F35] hover:text-[#B96F35] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedField === "ifsc" ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {isHi ? "कॉपी किया गया" : "Copied"}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {isHi ? "IFSC कॉपी करें" : "Copy IFSC"}
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-6 grid sm:grid-cols-12 gap-2 items-baseline">
                    <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B96F35]">
                      Registered Holder
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-base text-[#171717]/75">
                      {editablePlaceholders.accountHolderName}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 6 — TRANSPARENCY
       * ===================================================================== */}
      <section className="bg-[#F8F7F3] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-14">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#478F8C]">
                  {isHi ? "04 // पारदर्शिता एवं विश्वास" : "04 // ACCOUNTABILITY"}
                </p>
                <h2 className="type-section-heading text-[#171717]">
                  {isHi ? "आपका विश्वास मायने रखता है।" : "YOUR TRUST MATTERS."}
                </h2>
              </div>

              <div className="lg:col-span-5">
                <div className="flex items-start gap-3 border-l-2 border-[#478F8C] pl-4 py-1">
                  <ShieldCheck
                    className="h-4 w-4 text-[#478F8C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-[#171717]/70 leading-relaxed">
                    {siteIdentity.registrationPlaceholder.legalStatus} ·{" "}
                    {siteIdentity.registrationPlaceholder.taxExemption}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#171717]/15">
              {transparencyLinks.map((item) => (
                <Link
                  key={item.index}
                  href={item.href}
                  className="group border-r border-b border-[#171717]/15 p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors hover:bg-[#E9E4D9]/45"
                >
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-[#B96F35] block">
                      {item.index}
                    </span>
                    <h3 className="type-sub-heading text-xl text-[#171717] group-hover:text-[#B96F35] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#171717]/70 leading-relaxed">
                      {item.note}
                    </p>
                  </div>

                  <span className="type-btn inline-flex items-center gap-2 text-[#171717] group-hover:text-[#B96F35] transition-colors">
                    {item.cta}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 7 — CLOSING CTA (DARK CHARCOAL #171717)
       * ===================================================================== */}
      <section className="bg-[#171717] text-[#F8F7F3] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B96F35]">
                  SHREE GANGA HELPING HANDS FOUNDATION
                </p>
                <h2 className="type-hero text-[#F8F7F3]">
                  {isHi
                    ? "हर सहयोगी हाथ मायने रखता है।"
                    : "EVERY HELPING HAND COUNTS."}
                </h2>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <p className="type-body text-base text-[#F8F7F3]/80">
                  {isHi
                    ? "छोटा हो या बड़ा, आपका हर सहयोग ज़मीनी कार्य और सामुदायिक संभाल को निरंतर गति देता है।"
                    : "Whether through a direct contribution or volunteering your time, your support helps turn everyday care into lasting community action."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("donate-options")}
                    className="group type-btn inline-flex items-center gap-2.5 rounded-[2px] bg-[#B96F35] px-7 py-4 text-[#F8F7F3] transition-colors hover:bg-[#9C5A28] cursor-pointer"
                  >
                    <span>{isHi ? "अभी सहयोग करें" : "Donate"}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <Link
                    href="/volunteer"
                    className="type-btn inline-flex items-center gap-2 rounded-[2px] border border-[#F8F7F3]/35 px-6 py-4 text-[#F8F7F3] transition-colors hover:border-[#F8F7F3] hover:bg-[#F8F7F3] hover:text-[#171717]"
                  >
                    {isHi ? "स्वयंसेवक बनें" : "Volunteer"}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

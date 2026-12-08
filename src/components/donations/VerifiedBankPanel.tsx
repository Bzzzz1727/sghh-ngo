"use client";

import React, { useState } from "react";
import { Check, Copy, QrCode } from "lucide-react";
import { donationBankDetails } from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface VerifiedBankPanelProps {
  compact?: boolean;
}

export function VerifiedBankPanel({ compact = false }: VerifiedBankPanelProps) {
  const { lang } = useLanguage();
  const [copiedField, setCopiedField] = useState<"account" | "ifsc" | null>(null);

  const handleCopy = async (value: string, field: "account" | "ifsc") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const { verified, editablePlaceholders } = donationBankDetails;

  return (
    <div className="grid gap-12 lg:grid-cols-12 items-start">
      {/* Left: Verified Bank Details + Copy Controls */}
      <div className="lg:col-span-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
          <span className="type-meta text-river">
            {lang === "hi"
              ? donationBankDetails.verifiedNoticeHi
              : donationBankDetails.verifiedNotice}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">
            Official Poster Data
          </span>
        </div>

        <dl className="divide-y divide-ink/12 border-b border-ink/12">
          <div className="py-5 grid sm:grid-cols-12 gap-2 items-baseline">
            <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
              Bank Name
            </dt>
            <dd className="sm:col-span-8 font-display font-semibold text-xl sm:text-2xl text-ink">
              {verified.bankName}
            </dd>
          </div>

          <div className="py-5 grid sm:grid-cols-12 gap-2 items-baseline">
            <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
              Branch
            </dt>
            <dd className="sm:col-span-8 font-display font-semibold text-xl sm:text-2xl text-ink">
              {verified.branch}
            </dd>
          </div>

          <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
                Account Number
              </dt>
              <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tracking-wider text-ink select-all">
                {verified.accountNumber}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(verified.accountNumber, "account")}
              aria-label="Copy Punjab National Bank account number"
              className="type-btn inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 text-paper hover:bg-ochre transition-colors cursor-pointer shrink-0"
            >
              {copiedField === "account" ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === "hi" ? "कॉपी किया गया" : "Copied"}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === "hi" ? "खाता संख्या कॉपी करें" : "Copy Account No."}
                </>
              )}
            </button>
          </div>

          <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
                IFSC Code
              </dt>
              <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tracking-wider text-ink select-all">
                {verified.ifscCode}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(verified.ifscCode, "ifsc")}
              aria-label="Copy IFSC code PUNB0059000"
              className="type-btn inline-flex items-center justify-center gap-2 border border-ink/30 px-5 py-3 text-ink hover:border-ochre hover:text-ochre transition-colors cursor-pointer shrink-0"
            >
              {copiedField === "ifsc" ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === "hi" ? "कॉपी किया गया" : "Copied"}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === "hi" ? "IFSC कॉपी करें" : "Copy IFSC"}
                </>
              )}
            </button>
          </div>
        </dl>

        {/* Unconfirmed Account Holder Name Placeholder */}
        <div className="border-l-2 border-ochre pl-5 py-1 space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ochre">
            {lang === "hi"
              ? donationBankDetails.pendingNoticeHi
              : donationBankDetails.pendingNotice}
          </p>
          <p className="font-sans text-sm sm:text-base text-ink/85">
            {editablePlaceholders.accountHolderName}
          </p>
        </div>

        {!compact && (
          <div className="pt-2 space-y-3">
            <p className="type-meta text-ink/55">
              {lang === "hi"
                ? "दान निर्देश (संपादनीय)"
                : "Donation Instructions (Editable)"}
            </p>
            <ul className="space-y-2 text-sm text-ink/75 leading-relaxed">
              {editablePlaceholders.instructions.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Right: Official UPI QR Space */}
      <div className="lg:col-span-4 bg-stone p-7 sm:p-8 space-y-6">
        <span className="type-meta text-ink/60 block">
          {lang === "hi" ? "आधिकारिक UPI QR स्थान" : "OFFICIAL UPI QR SPACE"}
        </span>

        <div className="aspect-square max-w-[220px] mx-auto border border-dashed border-ink/25 bg-paper flex flex-col items-center justify-center p-6 text-center gap-3">
          <QrCode className="h-12 w-12 text-ink/35 stroke-[1.25]" aria-hidden="true" />
          <p className="font-mono text-[10px] leading-relaxed text-ink/60">
            {editablePlaceholders.upiPlaceholderNote}
          </p>
        </div>

        <p className="text-xs text-ink/65 leading-relaxed">
          {lang === "hi"
            ? "किसी भी भुगतान से पहले कृपया आधिकारिक UPI QR व खाताधारक नाम की पुष्टि करें।"
            : "Unverified registration, 80G/tax exemption, or additional payment claims are intentionally omitted pending foundation verification."}
        </p>
      </div>
    </div>
  );
}

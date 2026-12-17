"use client";

import React, { useState } from "react";
import { Check, Copy, Info, Landmark } from "lucide-react";
import { donationBankDetails } from "@/data/siteContent";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface VerifiedBankPanelProps {
  compact?: boolean;
}

export function VerifiedBankPanel({ compact = false }: VerifiedBankPanelProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [copiedField, setCopiedField] = useState<"account" | "ifsc" | null>(
    null
  );

  const handleCopy = async (value: string, field: "account" | "ifsc") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const { verified, transferSteps, transferStepsHi, receiptNotice, receiptNoticeHi } =
    donationBankDetails;

  return (
    <div className="grid gap-12 lg:grid-cols-12 items-start">
      {/* Left: Verified Bank Details + Copy Controls */}
      <div className="lg:col-span-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
          <span className="inline-flex items-center gap-2 type-meta text-river">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi
              ? donationBankDetails.verifiedNoticeHi
              : donationBankDetails.verifiedNotice}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            NEFT / IMPS / RTGS
          </span>
        </div>

        <dl className="divide-y divide-ink/12 border-b border-ink/12">
          <div className="py-5 grid sm:grid-cols-12 gap-2 items-baseline">
            <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
              {isHi ? "बैंक का नाम" : "Bank Name"}
            </dt>
            <dd className="sm:col-span-8 font-display font-semibold text-xl sm:text-2xl text-ink">
              {verified.bankName}
            </dd>
          </div>

          <div className="py-5 grid sm:grid-cols-12 gap-2 items-baseline">
            <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
              {isHi ? "शाखा" : "Branch"}
            </dt>
            <dd className="sm:col-span-8 font-display font-semibold text-xl sm:text-2xl text-ink">
              {verified.branch}
            </dd>
          </div>

          <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
                {isHi ? "खाता संख्या" : "Account Number"}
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

          <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
                {isHi ? "IFSC कोड" : "IFSC Code"}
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
        </dl>

        {/* Honest Donation Receipts Notice */}
        <div className="border-l-2 border-ochre bg-stone/50 pl-5 pr-4 py-3 flex items-start gap-3">
          <Info className="h-4 w-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ochre">
              {isHi ? "दान रसीद सूचना" : "Donation Receipts"}
            </p>
            <p className="text-sm text-ink/80 leading-relaxed">
              {isHi ? receiptNoticeHi : receiptNotice}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Simple Bank Transfer Guide */}
      <div className="lg:col-span-4 bg-stone p-7 sm:p-8 space-y-6">
        <span className="type-meta text-ink/65 block">
          {isHi ? "बैंक हस्तांतरण प्रक्रिया" : "HOW TO TRANSFER"}
        </span>

        <ol className="space-y-4 text-sm text-ink/80 leading-relaxed">
          {(isHi ? transferStepsHi : transferSteps).map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 border-b border-ink/10 pb-3.5 last:border-b-0 last:pb-0"
            >
              <span className="font-mono text-xs text-ochre shrink-0 pt-0.5">
                {`0${idx + 1}`}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        {!compact && (
          <p className="border-t border-ink/12 pt-4 text-xs text-ink/65 leading-relaxed">
            {isHi
              ? "कृपया हस्तांतरण से पहले ऊपर दिए गए बैंक नाम, खाता संख्या और IFSC कोड की जांच अवश्य करें।"
              : "Please double-check the account number and IFSC code before confirming your transfer."}
          </p>
        )}
      </div>
    </div>
  );
}

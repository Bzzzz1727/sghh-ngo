"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { donationBankDetails } from "@/data/siteContent";

const presetAmounts = ["1500", "3000", "5000", "15000"];

export function DonateWidgetClient() {
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState("3000");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pledged, setPledged] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!numeric || numeric < 100) {
      setError("Please enter a valid contribution amount of at least ₹100.");
      return;
    }
    if (!donorName.trim()) {
      setError("Please enter your name for the pledge record.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setPledged(true);
  };

  return (
    <div className="border-t border-ink/20 pt-8 sm:pt-10 space-y-6">
      <div className="border-b border-ink/12 pb-6">
        <p className="type-meta text-ochre">
          CONTRIBUTION PLEDGE PLACEHOLDER
        </p>
        <h2 className="mt-3 type-sub-heading text-2xl sm:text-3xl text-ink">
          Select support cadence & amount.
        </h2>
        <p className="mt-2 font-mono text-[11px] text-ink/55">
          Note: Connect a verified Indian payment gateway (Razorpay / Stripe / Bank API) before accepting live transactions.
        </p>
      </div>

      {pledged ? (
        <div role="status" className="border-l-2 border-river bg-stone/60 p-6 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-river shrink-0 mt-0.5" />
            <div>
              <h3 className="type-sub-heading text-xl text-ink">
                Pledge summary prepared (Prototype)
              </h3>
              <p className="mt-1 text-sm text-ink/80">
                {donorName} — ₹{Number(amount).toLocaleString("en-IN")} ({frequency}). No payment has been processed in this frontend build. Use verified bank transfer details or integrate a payment gateway prior to launch.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPledged(false)}
            className="type-btn border border-ink px-4 py-2.5 text-ink hover:bg-ink hover:text-paper cursor-pointer"
          >
            Adjust Pledge
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-2 border border-ink/20">
            {(["one-time", "monthly"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFrequency(mode)}
                className={`type-btn py-3.5 transition-colors cursor-pointer ${
                  frequency === mode
                    ? "bg-ink text-paper"
                    : "bg-paper text-ink/70 hover:bg-stone/60"
                }`}
              >
                {mode === "one-time" ? "One-Time Support" : "Monthly Care"}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">
              Preset Amount (INR Placeholder)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`border py-3 font-mono text-sm transition-colors cursor-pointer ${
                    amount === preset
                      ? "border-ochre bg-ochre text-paper"
                      : "border-ink/20 bg-paper text-ink hover:border-ink"
                  }`}
                >
                  ₹{Number(preset).toLocaleString("en-IN")}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-amount"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-2"
            >
              Or Custom Amount (INR)
            </label>
            <input
              id="custom-amount"
              type="number"
              min={100}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-ink/20 bg-paper px-4 py-3 font-mono text-sm text-ink focus:border-ochre"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="donor-name"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-2"
              >
                Full Name *
              </label>
              <input
                id="donor-name"
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              />
            </div>
            <div>
              <label
                htmlFor="donor-email"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-2"
              >
                Email Address *
              </label>
              <input
                id="donor-email"
                type="email"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                placeholder="name@example.org"
                className="w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-ochre"
              />
            </div>
          </div>

          {error && (
            <p className="flex items-center gap-2 font-mono text-xs text-ochre">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </p>
          )}

          <button
            type="submit"
            className="type-btn w-full bg-ink py-4 text-paper hover:bg-ochre transition-colors cursor-pointer"
          >
            Record Contribution Pledge (Prototype)
          </button>

          <p className="text-xs text-ink/60">
            Direct Bank: {donationBankDetails.verified.bankName} ({donationBankDetails.verified.branch}) ·{" "}
            <Link href="/support-us" className="underline hover:text-ochre">
              Review Transparency Notes
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}

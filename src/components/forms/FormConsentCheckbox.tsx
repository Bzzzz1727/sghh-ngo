"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

interface FormConsentCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  isHi: boolean;
}

export function FormConsentCheckbox({
  id,
  checked,
  onChange,
  error,
  isHi,
}: FormConsentCheckboxProps) {
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 cursor-pointer">
        <input
          id={id}
          type="checkbox"
          required
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 shrink-0 accent-ochre cursor-pointer"
        />
        <span className="text-xs text-ink/75 leading-relaxed">
          {isHi ? (
            <>
              मैंने{" "}
              <Link
                href="/privacy-policy"
                className="underline decoration-ink/35 hover:text-earth font-medium"
              >
                गोपनीयता नीति
              </Link>{" "}
              और{" "}
              <Link
                href="/terms"
                className="underline decoration-ink/35 hover:text-earth font-medium"
              >
                नियम एवं शर्तें
              </Link>{" "}
              पढ़ ली हैं और उनसे सहमत हूँ, तथा यह समझता/समझती हूँ कि मेरे द्वारा प्रस्तुत जानकारी का उपयोग किस प्रकार किया जाएगा।
            </>
          ) : (
            <>
              I have read and agree to the{" "}
              <Link
                href="/privacy-policy"
                className="underline decoration-ink/35 hover:text-earth font-medium"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="underline decoration-ink/35 hover:text-earth font-medium"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and understand how my submitted information will be used.
            </>
          )}
        </span>
      </label>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ochre"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

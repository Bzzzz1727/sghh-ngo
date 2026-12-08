import React from "react";
import Image from "next/image";

interface SghhfLogoProps {
  variant?: "header" | "footer";
  tone?: "dark" | "light";
  showWordmark?: boolean;
}

/**
 * Renders the unaltered official Shree Ganga Helping Hands Foundation logo
 * with original colours and proportions preserved.
 */
export function SghhfLogo({
  variant = "header",
  tone = "dark",
  showWordmark = true,
}: SghhfLogoProps) {
  const isFooter = variant === "footer";
  const textColor =
    tone === "light"
      ? "text-paper"
      : isFooter
      ? "text-ink"
      : "text-[#252923]";
  const mutedColor =
    tone === "light"
      ? "text-paper/60"
      : isFooter
      ? "text-ink/55"
      : "text-[#252923]/60";

  return (
    <span
      className={`inline-flex items-center select-none ${
        isFooter ? "gap-3" : "gap-3.5 sm:gap-4"
      }`}
    >
      <span
        className={`relative shrink-0 inline-flex items-center justify-center ${
          isFooter
            ? "h-12 w-12 sm:h-14 sm:w-14"
            : "h-11 w-11 sm:h-12 sm:w-12"
        }`}
      >
        <Image
          src="/images/sghhf-logo.png"
          alt="Shree Ganga Helping Hands Foundation official logo"
          width={432}
          height={432}
          preload={!isFooter}
          loading={isFooter ? "lazy" : "eager"}
          className="h-full w-full object-contain"
        />
      </span>

      {showWordmark && (
        <span className="flex flex-col justify-center leading-none">
          <span
            className={`font-display tracking-[-0.03em] ${textColor} ${
              isFooter
                ? "font-semibold text-base sm:text-lg"
                : "font-bold text-[17px] sm:text-[19px]"
            }`}
          >
            Shree Ganga
          </span>
          <span
            className={`font-mono uppercase tracking-[0.18em] ${mutedColor} ${
              isFooter
                ? "text-[9px] mt-1"
                : "text-[8.5px] sm:text-[9.5px] mt-1.5"
            }`}
          >
            Helping Hands Foundation
          </span>
        </span>
      )}
    </span>
  );
}

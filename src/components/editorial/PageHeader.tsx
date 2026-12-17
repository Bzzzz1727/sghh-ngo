"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface Breadcrumb {
  label: string;
  labelHi?: string;
  href?: string;
}

interface PageHeaderProps {
  code: string;
  codeHi?: string;
  title: string;
  titleHi?: string;
  hindiTitle?: string;
  subtitle: string;
  subtitleHi?: string;
  breadcrumbs?: Breadcrumb[];
}

export function PageHeader({
  code,
  codeHi,
  title,
  titleHi,
  hindiTitle,
  subtitle,
  subtitleHi,
  breadcrumbs,
}: PageHeaderProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section className="border-b border-ink/12 bg-paper pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
              {breadcrumbs.map((crumb, idx) => {
                const crumbLabel =
                  isHi && crumb.labelHi ? crumb.labelHi : crumb.label;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">/</span>}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-ochre transition-colors"
                      >
                        {crumbLabel}
                      </Link>
                    ) : (
                      <span className="text-ink">{crumbLabel}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-5xl space-y-6">
          <p className="type-meta text-ochre">
            {isHi && codeHi ? codeHi : code}
          </p>

          <h1 className="type-page-title text-ink">
            {isHi && titleHi ? titleHi : title}
          </h1>

          {hindiTitle && !isHi && (
            <p
              className="font-hindi-display text-xl sm:text-2xl text-river"
              lang="hi"
            >
              {hindiTitle}
            </p>
          )}

          <p className="type-lead text-base sm:text-xl text-ink/75 max-w-2xl">
            {isHi && subtitleHi ? subtitleHi : subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

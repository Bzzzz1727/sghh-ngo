import React from "react";
import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  code: string;
  title: string;
  hindiTitle?: string;
  subtitle: string;
  breadcrumbs?: Breadcrumb[];
}

export function PageHeader({
  code,
  title,
  hindiTitle,
  subtitle,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b border-ink/12 bg-paper pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-ochre transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-5xl space-y-6">
          <p className="type-meta text-ochre">{code}</p>

          <h1 className="type-page-title text-ink">{title}</h1>

          {hindiTitle && (
            <p
              className="font-hindi-display text-xl sm:text-2xl text-river"
              lang="hi"
            >
              {hindiTitle}
            </p>
          )}

          <p className="type-lead text-base sm:text-xl text-ink/75 max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

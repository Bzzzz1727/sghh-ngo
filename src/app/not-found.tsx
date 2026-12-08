import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-paper py-24 sm:py-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6">
        <p className="type-meta text-ochre">404 // PAGE NOT FOUND</p>
        <h1 className="type-page-title text-ink">
          This page could not be located.
        </h1>
        <p className="type-body text-base text-ink/70">
          The dispatch or initiative route you requested does not exist in the current SGHHF index.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="type-btn inline-flex items-center gap-2 bg-ink px-7 py-4 text-paper hover:bg-ochre transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Return to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}

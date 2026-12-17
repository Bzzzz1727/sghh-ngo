import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { Reveal } from "@/components/editorial/Reveal";
import { aboutContent, siteIdentity } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "Mission, vision, and guiding principles of Shree Ganga Helping Hands Foundation (SGHHF).",
};

export default function MissionVisionPage() {
  return (
    <>
      <PageHeader
        code={`PURPOSE // ${siteIdentity.shortName} · ${siteIdentity.uniqueId}`}
        codeHi={`उद्देश्य // ${siteIdentity.shortName} · ${siteIdentity.uniqueId}`}
        title="Small Acts. Meaningful Change."
        titleHi="छोटे प्रयास। सार्थक बदलाव।"
        subtitle={`Established on ${siteIdentity.establishedDate} · ${siteIdentity.geographicalReach}`}
        subtitleHi={`स्थापना: ${siteIdentity.establishedDateHi} · ${siteIdentity.geographicalReachHi}`}
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "About", labelHi: "परिचय", href: "/about" },
          { label: "Mission & Vision", labelHi: "मिशन एवं दृष्टि" },
        ]}
      />

      {/* Mission Statement (Light Parchment Surface) */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Reveal className="border-l-2 border-ochre pl-6 sm:pl-10 space-y-5">
            <p className="type-meta text-ochre">01 // OUR MISSION</p>
            <h2 className="type-editorial-quote text-2xl sm:text-4xl lg:text-[2.65rem] text-ink leading-snug">
              {aboutContent.mission.statement}
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Vision Statement (Deep River Slate Contrast) */}
      <section className="bg-river-deep text-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Reveal className="border-l-2 border-[#7CC7CF] pl-6 sm:pl-10 space-y-5">
            <p className="type-meta text-[#7CC7CF]">02 // OUR VISION</p>
            <h2 className="type-editorial-quote text-2xl sm:text-4xl lg:text-[2.65rem] text-paper leading-snug">
              {aboutContent.vision.statement}
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Guiding Principles (Three Central Highlights) */}
      <section className="bg-stone py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="type-meta text-ochre">03 // GUIDING PRINCIPLES</p>
            <h2 className="mt-3 type-section-heading text-ink mb-12">
              Three pillars shaping every effort.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 border-t border-l border-ink/15 bg-paper">
            {aboutContent.values.map((v, idx) => (
              <Reveal
                key={v.index}
                delay={idx * 0.08}
                className="border-r border-b border-ink/15 p-8 sm:p-10 space-y-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-ochre block">
                  {v.index}
                </span>
                <h3 className="type-section-heading text-3xl sm:text-4xl text-ink">
                  {v.title}
                </h3>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="type-btn inline-flex items-center gap-2 bg-ink px-7 py-4 text-paper hover:bg-ochre transition-colors"
            >
              About the Foundation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/team"
              className="type-btn inline-flex items-center gap-2 border border-ink/30 px-7 py-4 text-ink hover:border-ochre hover:text-ochre transition-colors"
            >
              Leadership & Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

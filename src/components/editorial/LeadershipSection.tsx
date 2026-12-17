"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User } from "lucide-react";
import { gsap, EASE_CINEMATIC } from "@/lib/gsap";
import { leadershipMembersData } from "@/data/updates";
import { useLanguage } from "@/components/layout/ScriptProvider";

interface LeadershipSectionProps {
  id?: string;
  sectionCode?: string;
  sectionCodeHi?: string;
  heading?: string;
  headingHi?: string;
  showDirectoryLink?: boolean;
  surface?: "paper" | "stone";
  className?: string;
}

export function LeadershipSection({
  id = "leadership",
  sectionCode = "LEADERSHIP // OUR TEAM",
  sectionCodeHi = "नेतृत्व // हमारी टीम",
  heading = "Stewards of the foundation.",
  headingHi = "संस्था का नेतृत्व।",
  showDirectoryLink = false,
  surface = "paper",
  className = "",
}: LeadershipSectionProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = grid.querySelectorAll("[data-leader-card]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: EASE_CINEMATIC,
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => mm.revert();
  }, [lang]);

  const surfaceClass = surface === "stone" ? "bg-stone/45" : "bg-paper";

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      className={`border-b border-ink/12 ${surfaceClass} py-16 sm:py-24 lg:py-28 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-ink/12 pb-6 mb-12 sm:mb-14">
          <div className="space-y-3">
            <p className="type-meta text-ochre">
              {isHi ? sectionCodeHi : sectionCode}
            </p>
            <h2
              id={`${id}-heading`}
              className="type-section-heading text-ink"
            >
              {isHi ? headingHi : heading}
            </h2>
          </div>

          {showDirectoryLink && (
            <Link
              href="/team"
              className="type-btn inline-flex items-center gap-2 text-ink hover:text-ochre transition-colors shrink-0"
            >
              {isHi ? "हमारी टीम देखें" : "Leadership & Volunteers"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div
          ref={gridRef}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {leadershipMembersData.map((member) => (
            <article
              key={member.id}
              data-leader-card
              className="group space-y-5 will-change-transform"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-md border border-ink/12 bg-stone">
                {member.imageSrc ? (
                  <Image
                    src={member.imageSrc}
                    alt={
                      member.imageAlt || `${member.name} — ${member.designation}`
                    }
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-between p-6 text-ink/60">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                        {member.plateCode}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                        4:5
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center gap-3 text-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 bg-paper/70 text-ink/45">
                        <User className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
                        {isHi
                          ? "छायाचित्र शीघ्र अपलोड होगा"
                          : "Photograph Pending"}
                      </span>
                    </div>

                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
                      SGHHF LEADERSHIP
                    </span>
                  </div>
                )}
              </div>

              <div className="border-b border-ink/15 pb-5 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ochre">
                  {member.index} ·{" "}
                  {isHi ? member.designationHi : member.designation}
                </p>
                <h3 className="type-sub-heading text-2xl sm:text-[1.65rem] text-ink">
                  {member.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

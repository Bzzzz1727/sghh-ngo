"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  fullscreenIndexLinks,
  secondaryIndexLinks,
  topNavigation,
} from "@/data/navigation";
import { siteIdentity } from "@/data/siteContent";
import { SghhfLogo } from "@/components/editorial/SghhfLogo";
import { useLanguage, LanguageMode } from "./ScriptProvider";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

function TwoLineMenuIcon({ open = false }: { open?: boolean }) {
  return (
    <span
      className="relative flex h-4 w-5 flex-col items-end justify-center gap-[6px]"
      aria-hidden="true"
    >
      <span
        className={`block h-[1.5px] w-5 bg-current transition-all duration-300 ease-out origin-center ${
          open
            ? "translate-y-[3.75px] rotate-45"
            : "group-hover:translate-x-0.5"
        }`}
      />
      <span
        className={`block h-[1.5px] bg-current transition-all duration-300 ease-out origin-center ${
          open
            ? "w-5 -translate-y-[3.75px] -rotate-45"
            : "w-3.5 group-hover:w-5"
        }`}
      />
    </span>
  );
}

function LanguageGroup({
  lang,
  setLang,
  tone = "dark",
}: {
  lang: LanguageMode;
  setLang: (mode: LanguageMode) => void;
  tone?: "dark" | "light";
}) {
  const isLight = tone === "light";
  const labelColor = isLight ? "text-paper/45" : "text-[#252923]/45";
  const inactiveColor = isLight
    ? "text-paper/60 hover:text-paper"
    : "text-[#252923]/60 hover:text-[#252923]";
  const activeColor = isLight ? "text-[#E59D5C]" : "text-[#B96F35]";
  const activeBar = isLight ? "bg-[#E59D5C]" : "bg-[#B96F35]";

  return (
    <div
      role="group"
      aria-label="Language selection"
      className="flex flex-col items-start justify-center"
    >
      <span
        className={`font-sans text-[8.5px] font-medium uppercase tracking-[0.2em] leading-none mb-1 ${labelColor}`}
      >
        LANGUAGE
      </span>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
          className={`relative px-1 py-0.5 font-sans text-[12.5px] leading-none transition-colors cursor-pointer ${
            lang === "en" ? `font-semibold ${activeColor}` : `font-medium ${inactiveColor}`
          }`}
        >
          EN
          <span
            aria-hidden="true"
            className={`absolute inset-x-1 -bottom-0.5 h-[1.5px] transition-opacity duration-200 ${activeBar} ${
              lang === "en" ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>

        <button
          type="button"
          onClick={() => setLang("hi")}
          aria-pressed={lang === "hi"}
          lang="hi"
          className={`relative px-1 py-0.5 font-sans text-[12.5px] leading-none transition-colors cursor-pointer ${
            lang === "hi" ? `font-semibold ${activeColor}` : `font-medium ${inactiveColor}`
          }`}
        >
          हिंदी
          <span
            aria-hidden="true"
            className={`absolute inset-x-1 -bottom-0.5 h-[1.5px] transition-opacity duration-200 ${activeBar} ${
              lang === "hi" ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { isScrolled, scrollDirection, setScrollLocked } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerFocused, setHeaderFocused] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const prefersReduced = useReducedMotion();

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    setScrollLocked(menuOpen);
    return () => {
      document.body.style.overflow = "";
      setScrollLocked(false);
    };
  }, [menuOpen, setScrollLocked]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const navLinks = topNavigation.filter((item) => !item.isCta);
  const donateItem = topNavigation.find((item) => item.isCta);

  const shouldHideHeader =
    !menuOpen && !headerFocused && isScrolled && scrollDirection === "down";

  return (
    <>
      <header
        onFocusCapture={() => setHeaderFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setHeaderFocused(false);
          }
        }}
        className={`sticky top-0 z-40 border-b transition-all duration-300 ease-out will-change-transform ${
          shouldHideHeader ? "-translate-y-full" : "translate-y-0"
        } ${
          isScrolled
            ? "border-[#252923]/15 bg-[#F8F7F3]/98 backdrop-blur-md"
            : "border-[#252923]/10 bg-[#F8F7F3]/95 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[74px] md:h-[86px] max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8 lg:px-12">
          {/* Left: Official Logo & Brand Lockup */}
          <Link
            href="/"
            aria-label="Shree Ganga Helping Hands Foundation — Home"
            className="py-1 pr-1 sm:pr-2 min-w-0 shrink-0"
          >
            <SghhfLogo variant="header" />
          </Link>

          {/* Right: Desktop Navigation + Three Distinct Control Groups */}
          <div className="hidden lg:flex items-center">
            <nav
              aria-label="Main navigation"
              className="flex items-center gap-5 xl:gap-7 pr-4 xl:pr-6"
            >
              {navLinks.map((item) => {
                const active = isActive(item.href);
                const labelText = lang === "hi" ? item.labelHi : item.label;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 font-sans font-medium text-[14.5px] tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                      active
                        ? "text-[#252923]"
                        : "text-[#252923]/72 hover:text-[#B96F35]"
                    }`}
                  >
                    {labelText}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0.5 h-[1.5px] bg-[#B96F35] transition-opacity duration-200 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Control Group 1: Language Selector */}
            <div className="flex items-center border-l border-[#252923]/14 px-4 xl:px-5">
              <LanguageGroup lang={lang} setLang={setLang} />
            </div>

            {/* Control Group 2: Donate CTA */}
            {donateItem && (
              <div className="flex items-center border-l border-[#252923]/14 px-4 xl:px-5">
                <Link
                  href={donateItem.href}
                  className="group inline-flex items-center gap-2 rounded-[2px] bg-[#B96F35] px-5 py-2.5 font-sans font-bold text-[12.5px] uppercase tracking-[0.08em] text-[#F8F7F3] whitespace-nowrap transition-colors duration-200 hover:bg-[#9C5A28]"
                >
                  <span>
                    {lang === "hi" ? donateItem.labelHi : donateItem.label}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}

            {/* Control Group 3: Menu */}
            <div className="flex items-center border-l border-[#252923]/14 pl-4 xl:pl-5">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={
                  menuOpen
                    ? "Close navigation menu"
                    : "Open full-screen index menu"
                }
                aria-expanded={menuOpen}
                aria-controls="fullscreen-menu"
                className="group inline-flex items-center gap-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#252923] hover:text-[#B96F35] transition-colors cursor-pointer"
              >
                <span>{lang === "hi" ? "सूची" : "MENU"}</span>
                <TwoLineMenuIcon open={menuOpen} />
              </button>
            </div>
          </div>

          {/* Tablet Controls (md to < lg): Three clean separated groups */}
          <div className="hidden md:flex lg:hidden items-center">
            <div className="flex items-center pr-4">
              <LanguageGroup lang={lang} setLang={setLang} />
            </div>

            {donateItem && (
              <div className="flex items-center border-l border-[#252923]/14 px-4">
                <Link
                  href={donateItem.href}
                  className="group inline-flex items-center gap-2 rounded-[2px] bg-[#B96F35] px-4 py-2 font-sans font-bold text-[12px] uppercase tracking-[0.08em] text-[#F8F7F3] whitespace-nowrap transition-colors duration-200 hover:bg-[#9C5A28]"
                >
                  <span>
                    {lang === "hi" ? donateItem.labelHi : donateItem.label}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}

            <div className="flex items-center border-l border-[#252923]/14 pl-4">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={
                  menuOpen
                    ? "Close navigation menu"
                    : "Open full-screen index menu"
                }
                aria-expanded={menuOpen}
                aria-controls="fullscreen-menu"
                className="group inline-flex items-center gap-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#252923] hover:text-[#B96F35] transition-colors cursor-pointer"
              >
                <span>{lang === "hi" ? "सूची" : "MENU"}</span>
                <TwoLineMenuIcon open={menuOpen} />
              </button>
            </div>
          </div>

          {/* Mobile Controls (< md): Compact language toggle + Menu control */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language selection"
              className="flex items-center gap-1 border-r border-[#252923]/14 pr-2"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-0.5 py-1 font-sans text-[11px] leading-none cursor-pointer ${
                  lang === "en"
                    ? "font-semibold text-[#B96F35] underline underline-offset-4"
                    : "font-medium text-[#252923]/65"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                aria-pressed={lang === "hi"}
                lang="hi"
                className={`px-0.5 py-1 font-sans text-[11px] leading-none cursor-pointer ${
                  lang === "hi"
                    ? "font-semibold text-[#B96F35] underline underline-offset-4"
                    : "font-medium text-[#252923]/65"
                }`}
              >
                हिंदी
              </button>
            </div>

            <button
              type="button"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group inline-flex items-center gap-2 py-2 pl-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#252923] hover:text-[#B96F35] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{lang === "hi" ? "सूची" : "MENU"}</span>
              <TwoLineMenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* Choreographed Full-Screen Typographic Curtain */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site index navigation"
            data-lenis-prevent
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.9 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.9 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-river-deep text-paper overflow-y-auto"
          >
            {/* Overlay Top Bar */}
            <div className="mx-auto flex h-[74px] md:h-[86px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12 border-b border-paper/12 shrink-0">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="py-1 pr-3"
              >
                <SghhfLogo variant="header" tone="light" />
              </Link>

              <div className="flex items-center">
                <div className="pr-5 sm:pr-6">
                  <LanguageGroup lang={lang} setLang={setLang} tone="light" />
                </div>

                <div className="border-l border-paper/15 pl-4 sm:pl-6">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="group inline-flex items-center gap-3 sm:gap-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper hover:text-[#E59D5C] transition-colors cursor-pointer py-2 whitespace-nowrap"
                  >
                    <span>{lang === "hi" ? "बंद करें" : "CLOSE"}</span>
                    <TwoLineMenuIcon open />
                  </button>
                </div>
              </div>
            </div>

            {/* Oversized Typographic Index */}
            <nav
              aria-label="Primary index"
              className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-8 sm:py-10 my-auto"
            >
              <p className="type-meta text-paper/50 mb-5">
                {lang === "hi" ? "मुख्य सूची" : "INDEX"}
              </p>
              <ul className="divide-y divide-paper/12 border-y border-paper/12">
                {fullscreenIndexLinks.map((item, idx) => {
                  const active = isActive(item.href);
                  const text = lang === "hi" ? item.labelHi : item.label;

                  return (
                    <motion.li
                      key={item.href}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: prefersReduced ? 0 : 0.1 + idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline justify-between gap-6 py-3.5 sm:py-4 transition-colors"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-10">
                          <span
                            className={`font-mono text-xs sm:text-sm tracking-[0.18em] transition-colors ${
                              active
                                ? "text-[#E59D5C]"
                                : "text-paper/45 group-hover:text-[#E59D5C]"
                            }`}
                          >
                            {item.index} —
                          </span>
                          <span
                            className={`font-display font-bold tracking-[-0.035em] leading-[0.96] text-3xl sm:text-5xl lg:text-6xl transition-all duration-300 group-hover:translate-x-2 ${
                              active
                                ? "text-[#E59D5C]"
                                : "text-paper group-hover:text-stone"
                            }`}
                          >
                            {text}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/40 group-hover:text-paper transition-colors hidden sm:inline">
                          {active ? "CURRENT" : "OPEN"}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Secondary Pages & Identity Footer */}
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-7 border-t border-paper/12 shrink-0">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                  {secondaryIndexLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMenuOpen(false)}
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        pathname === sub.href
                          ? "text-[#E59D5C]"
                          : "text-paper/65 hover:text-paper"
                      }`}
                    >
                      {lang === "hi" ? sub.labelHi : sub.label}
                    </Link>
                  ))}
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45 shrink-0">
                  {siteIdentity.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

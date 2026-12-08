import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { OurWorkSection } from "@/components/home/OurWorkSection";
import { FeaturedStorySection } from "@/components/home/FeaturedStorySection";
import { GetInvolvedSection } from "@/components/home/GetInvolvedSection";
import { CinematicClosingSection } from "@/components/home/CinematicClosingSection";

/**
 * Homepage — Contemporary Indian Editorial Structure (Sections A through H):
 * A. Navigation (SiteHeader in RootLayout)
 * B. Hero Section
 * C. About the Foundation (Deep River Slate contrast)
 * D. Our Impact (Large numerical placeholders)
 * E. Our Initiatives (Warm Sand image-led alternating rows)
 * F. Stories from the Ground (Photography-first editorial spread)
 * G. Get Involved (Brand Saffron Ochre contrast)
 * H. Cinematic Closing Sequence (Scroll-driven finale transitioning into Footer)
 * I. Footer (SiteFooter in RootLayout)
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ImpactSection />
      <OurWorkSection />
      <FeaturedStorySection />
      <GetInvolvedSection />
      <CinematicClosingSection />
    </>
  );
}

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { OurWorkSection } from "@/components/home/OurWorkSection";
import { FeaturedStorySection } from "@/components/home/FeaturedStorySection";
import { LeadershipSection } from "@/components/editorial/LeadershipSection";
import { VolunteerTeamPhoto } from "@/components/editorial/VolunteerTeamPhoto";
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
      <LeadershipSection
        sectionCode="LEADERSHIP // OUR TEAM"
        heading="The stewards behind SGHHF."
        headingHi="संस्था का नेतृत्व।"
        showDirectoryLink
        surface="stone"
        className="border-t border-ink/12"
      />
      <VolunteerTeamPhoto surface="paper" />
      <GetInvolvedSection />
      <CinematicClosingSection />
    </>
  );
}

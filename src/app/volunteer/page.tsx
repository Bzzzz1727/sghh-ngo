import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { VolunteerTeamPhoto } from "@/components/editorial/VolunteerTeamPhoto";
import { VolunteerSectionWorkspace } from "@/components/forms/VolunteerSectionWorkspace";

export const metadata: Metadata = {
  title: "Volunteer With Us",
  description:
    "Explore volunteer opportunities in Community Outreach, Education & Mentorship, Events & Campaigns, and Creative & Digital Support with Shree Ganga Helping Hands Foundation.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHeader
        code="GET INVOLVED // VOLUNTEER"
        codeHi="सहभागिता // स्वयंसेवा"
        title="Show up with consistency and care."
        titleHi="निरंतरता और संवेदनशीलता के साथ जुड़ें।"
        subtitle="Volunteer with Shree Ganga Helping Hands Foundation across on-ground community outreach, children's education, campaigns, or remote creative support."
        subtitleHi="सामुदायिक पहुंच, बच्चों की शिक्षा, जागरूकता अभियानों या रिमोट रचनात्मक सहयोग के माध्यम से श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के साथ जुड़ें।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Get Involved", labelHi: "सहभागिता", href: "/get-involved" },
          { label: "Volunteer", labelHi: "स्वयंसेवा" },
        ]}
      />

      <VolunteerTeamPhoto />

      <VolunteerSectionWorkspace />
    </>
  );
}

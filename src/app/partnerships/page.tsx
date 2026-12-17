import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PartnershipSectionWorkspace } from "@/components/forms/PartnershipSectionWorkspace";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with Shree Ganga Helping Hands Foundation on community initiatives, educational support, awareness campaigns and social welfare activities.",
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        code="GET INVOLVED // PARTNER WITH US"
        codeHi="सहभागिता // साझेदारी"
        title="Let's Create Change Together."
        titleHi="आइए मिलकर बदलाव लाएँ।"
        subtitle="We invite NGOs, schools, colleges, companies, community groups, and individuals to collaborate with Shree Ganga Helping Hands Foundation."
        subtitleHi="हम एनजीओ, विद्यालयों, महाविद्यालयों, कंपनियों, सामुदायिक समूहों और व्यक्तियों को श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के साथ सहयोग के लिए आमंत्रित करते हैं।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Get Involved", labelHi: "सहभागिता", href: "/get-involved" },
          { label: "Partner With Us", labelHi: "साझेदारी करें" },
        ]}
      />

      <PartnershipSectionWorkspace surface="paper" />
    </>
  );
}

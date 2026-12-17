import type { Metadata } from "next";
import { ContactExperience } from "@/components/contact/ContactExperience";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Shree Ganga Helping Hands Foundation via email, phone, WhatsApp, or official social media channels.",
};

export default function ContactPage() {
  return <ContactExperience />;
}

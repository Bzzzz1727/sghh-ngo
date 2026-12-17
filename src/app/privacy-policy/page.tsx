import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Shree Ganga Helping Hands Foundation (SGHHF), explaining information collected via website forms, retention, responsible oversight, and privacy requests.",
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentView kind="privacy" />;
}

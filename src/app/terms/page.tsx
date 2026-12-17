import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing website usage, form submissions, volunteer applications, partnerships, content ownership, and donation disclosures for Shree Ganga Helping Hands Foundation (SGHHF).",
};

export default function TermsPage() {
  return <LegalDocumentView kind="terms" />;
}

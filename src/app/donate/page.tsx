import type { Metadata } from "next";
import { DonateExperience } from "@/components/donations/DonateExperience";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Give a little. Change a lot. Support Shree Ganga Helping Hands Foundation with verified Punjab National Bank details and transparent stewardship.",
};

export default function DonatePage() {
  return <DonateExperience />;
}

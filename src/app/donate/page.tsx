import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { VerifiedBankPanel } from "@/components/donations/VerifiedBankPanel";
import { DonateWidgetClient } from "@/components/forms/DonateWidgetClient";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Verified Punjab National Bank (PNB) Bhagwant Nagar, Unnao (UP) donation details and UPI QR placeholder for Shree Ganga Helping Hands Foundation.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader
        code="SUPPORT US // DONATE"
        title="Direct support for community initiatives."
        subtitle="Verified Punjab National Bank details supplied on SGHHF's official awareness poster are listed below. Unconfirmed account holder and UPI details are marked as editable placeholders."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Support Us", href: "/support-us" },
          { label: "Donate" },
        ]}
      />

      {/* Verified Bank Details + Copy Buttons + UPI QR Space */}
      <section className="border-b border-ink/12 bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <VerifiedBankPanel />
        </div>
      </section>

      {/* Contribution Pledge Prototype */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <DonateWidgetClient />
        </div>
      </section>
    </>
  );
}

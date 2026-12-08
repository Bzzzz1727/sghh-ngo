import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { UpdatesListClient } from "@/components/archive/UpdatesListClient";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Announcements, field news, and upcoming community events for Shree Ganga Helping Hands Foundation.",
};

export default function NewsEventsPage() {
  return (
    <>
      <PageHeader
        code="BULLETIN // NEWS & EVENTS"
        title="Announcements & field dispatches."
        subtitle="Stay informed about SGHHF public notices, volunteer orientations, and community gatherings. Entries below are editable placeholders."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Stories", href: "/stories" },
          { label: "News & Events" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <UpdatesListClient />
        </div>
      </section>
    </>
  );
}

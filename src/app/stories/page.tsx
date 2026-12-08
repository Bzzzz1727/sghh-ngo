import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { StoriesArchiveClient } from "@/components/archive/StoriesArchiveClient";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Editorial archive of community, volunteer, and foundation stories for Shree Ganga Helping Hands Foundation (placeholder content).",
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        code="STORIES // EDITORIAL ARCHIVE"
        title="Behind every action, there's a story."
        subtitle="A publication archive structured for community, volunteer, and activity narratives. All entries currently use respectful structural placeholders."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Stories" }]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <StoriesArchiveClient />
        </div>
      </section>
    </>
  );
}

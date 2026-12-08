import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { GalleryClient } from "@/components/archive/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Responsive photo and video documentary placeholder archive for Shree Ganga Helping Hands Foundation.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        code="ARCHIVE // PHOTO & VIDEO GALLERY"
        title="Documentary frames & field reels."
        subtitle="Architectural frames reserved for verified SGHHF photographs and short documentary films. Select any frame to inspect."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Stories", href: "/stories" },
          { label: "Gallery" },
        ]}
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <GalleryClient />
        </div>
      </section>
    </>
  );
}

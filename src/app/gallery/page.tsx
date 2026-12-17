import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { GalleryClient } from "@/components/archive/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery & Media",
  description:
    "Visual archive of field moments, videos, and documentary media from Shree Ganga Helping Hands Foundation.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        code="ARCHIVE // GALLERY & MEDIA"
        codeHi="अभिलेखागार // गैलरी एवं मीडिया"
        title="Gallery & Media."
        titleHi="गैलरी एवं मीडिया।"
        subtitle="A visual archive linking to and showcasing moments from Shree Ganga Helping Hands Foundation's fieldwork."
        subtitleHi="श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के ज़मीनी कार्यों के पलों को दर्शाता दृश्य अभिलेखागार।"
        breadcrumbs={[
          { label: "Home", labelHi: "मुख्य पृष्ठ", href: "/" },
          { label: "Stories", labelHi: "कहानियाँ", href: "/stories" },
          { label: "Gallery & Media", labelHi: "गैलरी एवं मीडिया" },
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

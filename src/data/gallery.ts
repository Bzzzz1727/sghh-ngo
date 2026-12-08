export interface GalleryItem {
  id: string;
  code: string;
  mediaType: "photo" | "video";
  title: string;
  titleHi: string;
  category:
    | "Event Photographs"
    | "Community Activities"
    | "Campaigns"
    | "Videos";
  categoryHi: string;
  datePlaceholder: string;
  locationPlaceholder: string;
  aspectClass: string;
  tone: "ink" | "river" | "terracotta" | "sand";
  durationPlaceholder?: string;
  captionPlaceholder: string;
  featuredOnHome?: boolean;
}

export const galleryData: GalleryItem[] = [
  {
    id: "gal-01",
    code: "ARC-01",
    mediaType: "photo",
    title: "[Event Photograph 01 — Community Gathering Placeholder]",
    titleHi: "[कार्यक्रम छायाचित्र 01 — सामुदायिक सभा प्लेसहोल्डर]",
    category: "Event Photographs",
    categoryHi: "कार्यक्रम छायाचित्र",
    datePlaceholder: "[Date Placeholder]",
    locationPlaceholder: "[Location Placeholder]",
    aspectClass: "aspect-[4/5]",
    tone: "ink",
    captionPlaceholder:
      "[PHOTOGRAPH PLACEHOLDER: Replace with verified event photograph from foundation gathering.]",
    featuredOnHome: true,
  },
  {
    id: "gal-02",
    code: "ARC-02",
    mediaType: "video",
    title: "[Documentary Video 01 — Voices Along the River]",
    titleHi: "[वृत्तचित्र वीडियो 01 — सामुदायिक संवाद]",
    category: "Videos",
    categoryHi: "वीडियो",
    datePlaceholder: "[Date Placeholder]",
    locationPlaceholder: "[Location Placeholder]",
    aspectClass: "aspect-[16/10]",
    tone: "river",
    durationPlaceholder: "[03:45 MIN REEL PLACEHOLDER]",
    captionPlaceholder:
      "[VIDEO THUMBNAIL PLACEHOLDER: Replace with documentary film still & link to verified field video.]",
    featuredOnHome: true,
  },
  {
    id: "gal-03",
    code: "ARC-03",
    mediaType: "photo",
    title: "[Community Activity 01 — Neighbourhood Field Drive]",
    titleHi: "[सामुदायिक गतिविधि 01 — क्षेत्रीय अभियान]",
    category: "Community Activities",
    categoryHi: "सामुदायिक गतिविधियाँ",
    datePlaceholder: "[Date Placeholder]",
    locationPlaceholder: "[Location Placeholder]",
    aspectClass: "aspect-[1/1]",
    tone: "terracotta",
    captionPlaceholder:
      "[PHOTOGRAPH PLACEHOLDER: Replace with documentary frame of community activity in progress.]",
    featuredOnHome: true,
  },
  {
    id: "gal-04",
    code: "ARC-04",
    mediaType: "photo",
    title: "[Campaign Frame 01 — Seasonal Awareness & Care]",
    titleHi: "[अभियान छायाचित्र 01 — जागरूकता एवं सहयोग]",
    category: "Campaigns",
    categoryHi: "अभियान",
    datePlaceholder: "[Date Placeholder]",
    locationPlaceholder: "[Location Placeholder]",
    aspectClass: "aspect-[16/11]",
    tone: "sand",
    captionPlaceholder:
      "[PHOTOGRAPH PLACEHOLDER: Replace with archival frame from an SGHHF campaign.]",
    featuredOnHome: true,
  },
  {
    id: "gal-05",
    code: "ARC-05",
    mediaType: "video",
    title: "[Field Dispatch Video 02 — Volunteer Reflections]",
    titleHi: "[फील्ड वीडियो 02 — स्वयंसेवक अनुभव]",
    category: "Videos",
    categoryHi: "वीडियो",
    datePlaceholder: "[Date Placeholder]",
    locationPlaceholder: "[Location Placeholder]",
    aspectClass: "aspect-[4/5]",
    tone: "ink",
    durationPlaceholder: "[05:12 MIN REEL PLACEHOLDER]",
    captionPlaceholder:
      "[VIDEO THUMBNAIL PLACEHOLDER: Replace with video still from field volunteer reflections.]",
    featuredOnHome: true,
  },
  {
    id: "gal-06",
    code: "ARC-06",
    mediaType: "photo",
    title: "[Community Activity 02 — Riverbank Study Placeholder]",
    titleHi: "[सामुदायिक गतिविधि 02 — नदी तट अध्ययन]",
    category: "Community Activities",
    categoryHi: "सामुदायिक गतिविधियाँ",
    datePlaceholder: "[Date Placeholder]",
    locationPlaceholder: "[Location Placeholder]",
    aspectClass: "aspect-[16/10]",
    tone: "river",
    captionPlaceholder:
      "[PHOTOGRAPH PLACEHOLDER: Replace with wide observational frame situating SGHHF's work.]",
    featuredOnHome: false,
  },
];

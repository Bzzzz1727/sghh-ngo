export interface GalleryItem {
  id: string;
  code: string;
  mediaType: "photo" | "video";
  title: string;
  titleHi: string;
  category: string;
  categoryHi: string;
  aspectClass: string;
  format?: "16:9" | "9:16";
  /** YouTube video ID when mediaType === "video" */
  videoId?: string;
  youtubeUrl?: string;
  /** Local image path in /public/images/ when mediaType === "photo" */
  imageSrc?: string;
  imageAlt?: string;
  relatedInitiative: string;
  relatedInitiativeHi: string;
  relatedInitiativeHref: string;
  storiesHref: string;
}

/**
 * Expandable Gallery & Media visual archive.
 * Reuses the foundation's existing YouTube activity videos without
 * duplicating files or adding fake/stock placeholders. Authentic
 * photographs and additional videos can be appended directly below.
 */
export const galleryData: GalleryItem[] = [
  {
    id: "gal-01",
    code: "MEDIA-01",
    mediaType: "video",
    title: "Cheshire Old Age Home",
    titleHi: "चेशायर वृद्धाश्रम",
    category: "Moments from the Field",
    categoryHi: "क्षेत्र के पल",
    aspectClass: "aspect-[16/9]",
    format: "16:9",
    videoId: "gRvxWI4fWNA",
    youtubeUrl: "https://www.youtube.com/watch?v=gRvxWI4fWNA",
    relatedInitiative: "Care Beyond Generations",
    relatedInitiativeHi: "पीढ़ियों से परे देखभाल",
    relatedInitiativeHref: "/our-work/care-beyond-generations",
    storiesHref: "/stories",
  },
  {
    id: "gal-02",
    code: "MEDIA-02",
    mediaType: "video",
    title: "Children's Stationery Distribution",
    titleHi: "बच्चों को स्टेशनरी वितरण",
    category: "Moments from the Field · Short",
    categoryHi: "क्षेत्र के पल · शॉर्ट",
    aspectClass: "aspect-[9/16]",
    format: "9:16",
    videoId: "GupmXCh_qPU",
    youtubeUrl: "https://youtube.com/shorts/GupmXCh_qPU",
    relatedInitiative: "Education & Future Guidance",
    relatedInitiativeHi: "शिक्षा एवं भविष्य मार्गदर्शन",
    relatedInitiativeHref: "/our-work/education-and-future-guidance",
    storiesHref: "/stories",
  },
  {
    id: "gal-03",
    code: "MEDIA-03",
    mediaType: "video",
    title: "Winter Blanket Distribution",
    titleHi: "शीतकालीन कंबल वितरण",
    category: "Moments from the Field · Short",
    categoryHi: "क्षेत्र के पल · शॉर्ट",
    aspectClass: "aspect-[9/16]",
    format: "9:16",
    videoId: "IRhtNeV5XvM",
    youtubeUrl: "https://youtube.com/shorts/IRhtNeV5XvM",
    relatedInitiative: "Warmth in Winter",
    relatedInitiativeHi: "सर्दियों में गर्माहट",
    relatedInitiativeHref: "/our-work/warmth-in-winter",
    storiesHref: "/stories",
  },
];

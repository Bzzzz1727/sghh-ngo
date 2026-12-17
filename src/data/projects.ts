export interface ProjectItem {
  slug: string;
  code: string;
  number: string;
  title: string;
  location?: string;
  status: "Community Initiative";
  shortDescription: string;
  plate: {
    code: string;
    aspect: string;
    tone: "river" | "terracotta" | "sand" | "ink";
    imageSrc?: string;
    imageAlt?: string;
    imageFit?: "cover" | "contain";
    caption: string;
  };
}

export interface CampaignItem {
  id: string;
  code: string;
  title: string;
  timelinePlaceholder: string;
  regionPlaceholder: string;
  status: string;
  description: string;
  ctaHref: string;
}

export const projectsData: ProjectItem[] = [
  {
    slug: "care-beyond-generations",
    code: "INITIATIVE 01",
    number: "01",
    title: "Care Beyond Generations",
    location: "Cheshire Old Age Home",
    status: "Community Initiative",
    shortDescription:
      "SGHHF visited the old age home, spent time with its residents and donated grocery essentials and drinking water bottles.",
    plate: {
      code: "PLATE 01 / CARE BEYOND GENERATIONS",
      aspect: "16:10 Documentary Frame",
      tone: "river",
      imageSrc: "/images/initiative-care-beyond-generations.jpg",
      imageAlt:
        "SGHHF volunteer spending time with a resident at Cheshire Old Age Home with a drinking water bottle",
      caption:
        "SGHHF volunteer visiting residents at Cheshire Old Age Home.",
    },
  },
  {
    slug: "education-and-future-guidance",
    code: "INITIATIVE 02",
    number: "02",
    title: "Education & Future Guidance",
    status: "Community Initiative",
    shortDescription:
      "SGHHF supported children from underserved communities with stationery and food. Volunteers also interacted with the children, encouraging them to think about their education, future opportunities and career paths.",
    plate: {
      code: "PLATE 02 / EDUCATION & FUTURE GUIDANCE",
      aspect: "16:10 Documentary Frame",
      tone: "sand",
      imageSrc: "/images/initiative-education-future-guidance.jpg",
      imageAlt:
        "SGHHF volunteer distributing refreshments and interacting with children during Education & Future Guidance",
      imageFit: "contain",
      caption:
        "SGHHF volunteer distributing refreshments and interacting with children.",
    },
  },
  {
    slug: "warmth-in-winter",
    code: "INITIATIVE 03",
    number: "03",
    title: "Warmth in Winter",
    status: "Community Initiative",
    shortDescription:
      "SGHHF distributed blankets to underprivileged individuals during winter to provide practical support and warmth.",
    plate: {
      code: "PLATE 03 / WARMTH IN WINTER",
      aspect: "16:10 Documentary Frame",
      tone: "sand",
      imageSrc: "/images/initiative-warmth-in-winter.jpg",
      imageAlt:
        "SGHHF volunteer distributing a blanket to an elderly woman during Warmth in Winter",
      imageFit: "contain",
      caption:
        "Distributing blankets for winter warmth and support.",
    },
  },
  {
    slug: "sharing-the-spirit-of-diwali",
    code: "INITIATIVE 04",
    number: "04",
    title: "Sharing the Spirit of Diwali",
    status: "Community Initiative",
    shortDescription:
      "SGHHF distributed festive items, including diyas, sweets and firecrackers, to underprivileged people during Diwali.",
    plate: {
      code: "PLATE 04 / SHARING THE SPIRIT OF DIWALI",
      aspect: "16:10 Documentary Frame",
      tone: "sand",
      imageSrc: "/images/initiative-sharing-spirit-of-diwali.jpg",
      imageAlt:
        "SGHHF volunteer distributing Diwali items to a child and family during Sharing the Spirit of Diwali",
      caption:
        "Sharing Diwali items with community members and children.",
    },
  },
  {
    slug: "care-and-dignity-for-all",
    code: "INITIATIVE 05",
    number: "05",
    title: "Care & Dignity for All",
    location: "Paul Mercy Home",
    status: "Community Initiative",
    shortDescription:
      "SGHHF distributed woollen clothes to residents with disabilities at Paul Mercy Home.",
    plate: {
      code: "INITIATIVE 05 / CARE & DIGNITY FOR ALL",
      aspect: "Paul Mercy Home",
      tone: "river",
      caption:
        "SGHHF distributed woollen clothes to residents with disabilities at Paul Mercy Home.",
    },
  },
];

export const campaignsData: CampaignItem[] = [
  {
    id: "campaign-01",
    code: "CMP-01",
    title: "[Campaign Title Placeholder 01]",
    timelinePlaceholder: "[Campaign Dates Placeholder]",
    regionPlaceholder: "[Target Region Placeholder]",
    status: "Active Placeholder",
    description:
      "[Editable Campaign Summary: Describe a time-bound awareness, relief, or community mobilisation campaign run by SGHHF.]",
    ctaHref: "/get-involved",
  },
  {
    id: "campaign-02",
    code: "CMP-02",
    title: "[Campaign Title Placeholder 02]",
    timelinePlaceholder: "[Seasonal Cycle Placeholder]",
    regionPlaceholder: "[Target Neighbourhoods Placeholder]",
    status: "Upcoming Placeholder",
    description:
      "[Editable Campaign Summary: Outline goals, community touchpoints, and how citizens can participate or contribute.]",
    ctaHref: "/volunteer",
  },
  {
    id: "campaign-03",
    code: "CMP-03",
    title: "[Campaign Title Placeholder 03]",
    timelinePlaceholder: "[Past Archive Placeholder]",
    regionPlaceholder: "[Region Placeholder]",
    status: "Archive Placeholder",
    description:
      "[Editable Campaign Summary: Summary of a past campaign kept as part of SGHHF's public record.]",
    ctaHref: "/annual-reports",
  },
];

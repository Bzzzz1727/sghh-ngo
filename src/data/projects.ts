export interface ProjectItem {
  slug: string;
  code: string;
  causeRef: string;
  title: string;
  datePlaceholder: string;
  locationPlaceholder: string;
  status: "Ongoing Placeholder" | "Completed Placeholder" | "Planned Placeholder";
  shortDescription: string;
  fullSummaryPlaceholder: string;
  objectivesPlaceholder: string[];
  communityContextPlaceholder: string;
  plate: {
    code: string;
    aspect: string;
    tone: "river" | "terracotta" | "sand" | "ink";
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
    slug: "initiative-field-dossier-01",
    code: "PRJ-01",
    causeRef: "STREAM 01 · [Cause Area 01]",
    title: "[Project Title Placeholder 01 — Community Initiative]",
    datePlaceholder: "[Month Year – Ongoing]",
    locationPlaceholder: "[District / Ward Placeholder, India]",
    status: "Ongoing Placeholder",
    shortDescription:
      "[Short Description Placeholder: Concise 2-sentence overview of this initiative's on-ground activity, participants, and continuity.]",
    fullSummaryPlaceholder:
      "[Detailed Project Dossier Placeholder: Replace with verified field narrative detailing how this initiative began, daily operations, local coordination structure, and observed community priorities.]",
    objectivesPlaceholder: [
      "[Objective 01 Placeholder — Define primary community outcome]",
      "[Objective 02 Placeholder — Define volunteer or local partner role]",
      "[Objective 03 Placeholder — Define seasonal or annual review cadence]",
    ],
    communityContextPlaceholder:
      "[Community Context Placeholder: Describe the neighbourhood or village setting, local collaborators, and practical constraints addressed by the team.]",
    plate: {
      code: "PLATE 04 / PRJ-01",
      aspect: "16:11 Horizontal Documentary Frame",
      tone: "river",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Field documentation of Initiative 01 in progress.]",
    },
  },
  {
    slug: "initiative-field-dossier-02",
    code: "PRJ-02",
    causeRef: "STREAM 02 · [Cause Area 02]",
    title: "[Project Title Placeholder 02 — Collective Care Drive]",
    datePlaceholder: "[Season / Year Placeholder]",
    locationPlaceholder: "[Locality / Cluster Placeholder]",
    status: "Ongoing Placeholder",
    shortDescription:
      "[Short Description Placeholder: Replace with factual description of the second featured project, its cadence, and local reach.]",
    fullSummaryPlaceholder:
      "[Detailed Project Dossier Placeholder: Document the operational rhythm, community feedback mechanisms, and resource requirements for Project 02.]",
    objectivesPlaceholder: [
      "[Objective 01 Placeholder — Core community support goal]",
      "[Objective 02 Placeholder — Local participation milestone]",
      "[Objective 03 Placeholder — Documentation & transparency note]",
    ],
    communityContextPlaceholder:
      "[Community Context Placeholder: Add verified demographic or geographical notes relevant to this project.]",
    plate: {
      code: "PLATE 05 / PRJ-02",
      aspect: "4:5 Vertical Documentary Frame",
      tone: "terracotta",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Portrait or observational study from Initiative 02.]",
    },
  },
  {
    slug: "initiative-field-dossier-03",
    code: "PRJ-03",
    causeRef: "STREAM 03 · [Cause Area 03]",
    title: "[Project Title Placeholder 03 — Neighbourhood Outreach]",
    datePlaceholder: "[Month Year Placeholder]",
    locationPlaceholder: "[City / Town Placeholder]",
    status: "Completed Placeholder",
    shortDescription:
      "[Short Description Placeholder: Outline a completed or cyclical community programme and the learnings carried forward.]",
    fullSummaryPlaceholder:
      "[Detailed Project Dossier Placeholder: Replace with post-project field review, volunteer reflections, and verified distribution or participation logs.]",
    objectivesPlaceholder: [
      "[Objective 01 Placeholder — Key deliverable]",
      "[Objective 02 Placeholder — Community handover or follow-up]",
    ],
    communityContextPlaceholder:
      "[Community Context Placeholder: Note local civic institutions, volunteers, or community elders involved.]",
    plate: {
      code: "PLATE 06 / PRJ-03",
      aspect: "16:11 Horizontal Documentary Frame",
      tone: "sand",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Wide observational frame from Initiative 03.]",
    },
  },
  {
    slug: "initiative-field-dossier-04",
    code: "PRJ-04",
    causeRef: "STREAM 04 · [Cause Area 04]",
    title: "[Project Title Placeholder 04 — Seasonal Response]",
    datePlaceholder: "[Upcoming / Annual Cycle]",
    locationPlaceholder: "[Regional Corridor Placeholder]",
    status: "Planned Placeholder",
    shortDescription:
      "[Short Description Placeholder: Describe an upcoming or seasonal foundation programme open for volunteer and partner support.]",
    fullSummaryPlaceholder:
      "[Detailed Project Dossier Placeholder: Outline planning milestones, resource needs, and how community members can co-lead this effort.]",
    objectivesPlaceholder: [
      "[Objective 01 Placeholder — Preparation & needs assessment]",
      "[Objective 02 Placeholder — Volunteer briefing & mobilisation]",
    ],
    communityContextPlaceholder:
      "[Community Context Placeholder: Specify seasonal factors and local coordination hubs.]",
    plate: {
      code: "PLATE 07 / PRJ-04",
      aspect: "4:5 Vertical Documentary Frame",
      tone: "ink",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Preparatory site documentation for Initiative 04.]",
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

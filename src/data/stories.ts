export interface StoryItem {
  slug: string;
  issueNumber: string;
  perspective:
    | "Community Story"
    | "Volunteer Experience"
    | "Testimonial"
    | "Foundation Activity";
  perspectiveHi: string;
  title: string;
  titleHi: string;
  subtitlePlaceholder: string;
  subjectPlaceholder: string;
  locationPlaceholder: string;
  datePlaceholder: string;
  excerpt: string;
  excerptHi: string;
  bodyPlaceholder: string[];
  pullQuotePlaceholder: string;
  plate: {
    code: string;
    aspect: string;
    tone: "ink" | "river" | "terracotta" | "sand";
    caption: string;
  };
}

export const storiesData: StoryItem[] = [
  {
    slug: "field-dispatch-story-01",
    issueNumber: "DISPATCH 01",
    perspective: "Community Story",
    perspectiveHi: "सामुदायिक कहानी",
    title: "[Community Story Headline Placeholder — Everyday Resilience Along the River]",
    titleHi: "[सामुदायिक कहानी शीर्षक प्लेसहोल्डर — स्थानीय सहयोग की दास्तान]",
    subtitlePlaceholder:
      "[Subhead Placeholder: A documentary profile documenting collective neighbourhood stewardship.]",
    subjectPlaceholder: "[Community Collective — Consent Verified Placeholder]",
    locationPlaceholder: "[Unnao / Ward Placeholder]",
    datePlaceholder: "[Month Year Placeholder]",
    excerpt:
      "[Story Excerpt Placeholder: Replace with a 2–3 line human-centred editorial summary introducing the community's voice without sensationalism.]",
    excerptHi:
      "[कहानी सारांश प्लेसहोल्डर: समुदाय की आवाज़ और ज़मीनी अनुभव को दर्शाने वाला संक्षिप्त संपादनीय परिचय।]",
    bodyPlaceholder: [
      "[Paragraph 01 Placeholder: Open with an observational scene from the field—time of day, place, and the human relationship at the centre of this story.]",
      "[Paragraph 02 Placeholder: Include verified quotes gathered with informed consent from community participants.]",
      "[Paragraph 03 Placeholder: Describe how Shree Ganga Helping Hands Foundation's involvement interacted with the community's own initiative.]",
    ],
    pullQuotePlaceholder:
      "“[Pull Quote Placeholder: Replace only with a verified verbatim quote recorded with subject consent.]”",
    plate: {
      code: "PLATE 08 / STORY 01",
      aspect: "4:5 Editorial Portrait Frame",
      tone: "terracotta",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Lead documentary portrait for Community Story — ensure informed consent before publishing.]",
    },
  },
  {
    slug: "field-dispatch-story-02",
    issueNumber: "DISPATCH 02",
    perspective: "Volunteer Experience",
    perspectiveHi: "स्वयंसेवक अनुभव",
    title: "[Volunteer Experience Placeholder — Learning to Listen Before Acting]",
    titleHi: "[स्वयंसेवक अनुभव प्लेसहोल्डर — ज़मीनी सहभागिता की सीख]",
    subtitlePlaceholder:
      "[Subhead Placeholder: Field notes from an SGHHF volunteer coordinator.]",
    subjectPlaceholder: "[Volunteer Name Placeholder · Role Placeholder]",
    locationPlaceholder: "[Field Hub Placeholder]",
    datePlaceholder: "[Month Year Placeholder]",
    excerpt:
      "[Story Excerpt Placeholder: A reflective account of what consistent field volunteering demands and teaches.]",
    excerptHi:
      "[स्वयंसेवक अनुभव सारांश: नियमित ज़मीनी सेवा और सामुदायिक संवाद से जुड़े अनुभव।]",
    bodyPlaceholder: [
      "[Paragraph 01 Placeholder: How the volunteer first encountered SGHHF and what drew them to show up consistently.]",
      "[Paragraph 02 Placeholder: Concrete moments from field coordination and learning directly from residents.]",
      "[Paragraph 03 Placeholder: Reflections on what 'Rooted in Humanity. United by Change.' looks like in daily practice.]",
    ],
    pullQuotePlaceholder:
      "“[Pull Quote Placeholder: Verified reflection from a volunteer coordinator.]”",
    plate: {
      code: "PLATE 09 / STORY 02",
      aspect: "16:11 Wide Observational Frame",
      tone: "river",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Candid field documentation of volunteers in dialogue.]",
    },
  },
  {
    slug: "field-dispatch-story-03",
    issueNumber: "DISPATCH 03",
    perspective: "Testimonial",
    perspectiveHi: "प्रशस्ति एवं विचार",
    title: "[Testimonial Placeholder — Dignity in Shared Continuity]",
    titleHi: "[प्रशस्ति प्लेसहोल्डर — निरंतर सहयोग और विश्वास]",
    subtitlePlaceholder:
      "[Subhead Placeholder: Verified words from community members, elders, or local collaborators.]",
    subjectPlaceholder: "[Participant / Community Elder Placeholder]",
    locationPlaceholder: "[Locality Placeholder]",
    datePlaceholder: "[Month Year Placeholder]",
    excerpt:
      "[Testimonial Excerpt Placeholder: Documenting direct community feedback and sustained trust without exaggeration.]",
    excerptHi:
      "[प्रशस्ति सारांश: समुदाय के सदस्यों अथवा स्थानीय सहयोगियों के सत्यापित विचार।]",
    bodyPlaceholder: [
      "[Paragraph 01 Placeholder: Contextual background written respectfully, foregrounding the speaker's own voice.]",
      "[Paragraph 02 Placeholder: What practical collaboration or support made a difference locally.]",
    ],
    pullQuotePlaceholder:
      "“[Pull Quote Placeholder: Verified testimonial recorded with documented consent.]”",
    plate: {
      code: "PLATE 10 / STORY 03",
      aspect: "4:5 Editorial Frame",
      tone: "sand",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Respectful environmental portrait for Testimonial.]",
    },
  },
  {
    slug: "field-dispatch-story-04",
    issueNumber: "DISPATCH 04",
    perspective: "Foundation Activity",
    perspectiveHi: "संस्थागत गतिविधि",
    title: "[Foundation Activity Dispatch Placeholder — Seasonal Field Drive Chronicle]",
    titleHi: "[संस्थागत गतिविधि प्लेसहोल्डर — क्षेत्रीय सेवा अभियान का विवरण]",
    subtitlePlaceholder:
      "[Subhead Placeholder: Documenting an organised SGHHF field activity from preparation to follow-up.]",
    subjectPlaceholder: "[SGHHF Field Coordination Desk Placeholder]",
    locationPlaceholder: "[Unnao / District Placeholder]",
    datePlaceholder: "[Month Year Placeholder]",
    excerpt:
      "[Activity Excerpt Placeholder: Chronological documentation of a foundation activity, participants involved, and community feedback.]",
    excerptHi:
      "[गतिविधि सारांश: संस्था द्वारा आयोजित किसी सामुदायिक गतिविधि की संक्षिप्त रिपोर्ट।]",
    bodyPlaceholder: [
      "[Paragraph 01 Placeholder: Background and local planning ahead of the activity.]",
      "[Paragraph 02 Placeholder: Execution notes, volunteer roles, and lessons carried forward.]",
    ],
    pullQuotePlaceholder:
      "“[Pull Quote Placeholder: Verified field note from activity coordinators.]”",
    plate: {
      code: "PLATE 11 / ACTIVITY 04",
      aspect: "16:10 Documentary Frame",
      tone: "ink",
      caption:
        "[PHOTOGRAPH PLACEHOLDER: Documentary field image of foundation activity.]",
    },
  },
];

/**
 * ============================================================================
 * SHREE GANGA HELPING HANDS FOUNDATION (SGHHF) — EDITABLE CONTENT STORE
 * ============================================================================
 * Official Names & Verified Banking Details (Punjab National Bank, Bhagwant
 * Nagar, Unnao, UP) are kept strictly untranslated and accurate.
 * All draft copy, causes, statistics, and unconfirmed fields are marked as
 * editable placeholders pending official foundation review.
 */

export const siteIdentity = {
  name: "Shree Ganga Helping Hands Foundation",
  shortName: "SGHHF",
  copyrightYear: "2026",
  tagline: "ROOTED IN HUMANITY. UNITED BY CHANGE.",
  supportingThought: "A movement of care.",
  hindi: {
    tagline: "मानवता में निहित। बदलाव से एकजुट।",
    supportingThought: "सेवा, करुणा और सामूहिक सहयोग की पहल।",
    shortDescription:
      "[संपादनीय परिचय: Shree Ganga Helping Hands Foundation ज़मीनी सहभागिता, करुणा और पारदर्शी सहयोग के माध्यम से समुदायों के साथ मिलकर कार्य करता है।]",
  },
  registrationPlaceholder: {
    legalStatus: "[Foundation Legal Structure — Pending Official Verification]",
    registrationNumber: "[Registration No. — Pending Verification]",
    taxExemption: "[Tax / Statutory Status — Do Not Claim Until Verified]",
  },
  shortDescription:
    "[Editable Foundation Summary: Shree Ganga Helping Hands Foundation brings together community-led action across interconnected social initiatives—guided by dignity and sustained care.]",
};

export const heroContent = {
  eyebrow: "SHREE GANGA HELPING HANDS FOUNDATION",
  eyebrowHi: "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन",
  headlineLines: ["DIGNITY IN", "EVERY HELPING", "HAND."],
  headlineLinesHi: ["हर सहयोगी हाथ में", "गरिमा और", "सार्थक बदलाव।"],
  supportingCopy:
    "A community-led Indian social-impact foundation uniting volunteers, local stewardship, and direct care where it matters most.",
  supportingCopyHi:
    "समुदायों के साथ कंधे से कंधा मिलाकर कार्य करने वाली एक मानवीय और पारदर्शी भारतीय सामाजिक पहल।",
  primaryCta: {
    label: "Donate Now",
    labelHi: "सहयोग करें",
    href: "/donate",
  },
  secondaryCta: {
    label: "Explore Initiatives",
    labelHi: "हमारा कार्य देखें",
    href: "/our-work",
  },
  plate: {
    code: "PLATE 01 / COMMUNITY ACTION",
    aspect: "16:9 Documentary Frame",
    caption:
      "[PHOTOGRAPH PLACEHOLDER: Replace with an authentic wide-format documentary photograph of SGHHF community work in progress.]",
    locationMeta: "[Unnao, Uttar Pradesh · Field Site Placeholder]",
  },
};

export const aboutSectionContent = {
  sectionCode: "01 // ABOUT THE FOUNDATION",
  sectionCodeHi: "01 // संस्था परिचय",
  headlineLines: ["WE SHOW UP", "WHERE CARE", "IS NEEDED."],
  headlineLinesHi: ["जहाँ संभाल की", "जरूरत हो, हम", "साथ खड़े होते हैं।"],
  introCopy:
    "[Editable Foundation Summary: Shree Ganga Helping Hands Foundation connects grassroots volunteers and local communities through practical, accountable action—without spectacle.]",
  introCopyHi:
    "[संपादनीय परिचय: Shree Ganga Helping Hands Foundation बिना किसी दिखावे के ज़मीनी स्वयंसेवकों और स्थानीय समुदायों को व्यावहारिक सहयोग से जोड़ता है।]",
  missionLabel: "MISSION STATEMENT (EDITABLE)",
  missionLabelHi: "संस्था का मिशन (संपादनीय)",
  missionStatement:
    "[Editable Mission: Mobilise community participation, transparent stewardship, and sustained field presence across SGHHF's verified social initiatives.]",
  missionStatementHi:
    "[संपादनीय मिशन: संस्था के सत्यापित सामाजिक उद्देश्यों के लिए सामुदायिक सहभागिता, पारदर्शिता और निरंतर ज़मीनी उपस्थिति सुनिश्चित करना।]",
  ctaLabel: "About the Foundation",
  ctaLabelHi: "संस्था के बारे में जानें",
  ctaHref: "/about",
  plate: {
    code: "PLATE 02 / FOUNDATION PORTRAIT",
    aspect: "4:5 Vertical Documentary Frame",
    caption:
      "[PHOTOGRAPH PLACEHOLDER: Replace with an authentic portrait of SGHHF coordinators or community volunteers.]",
    locationMeta: "[Unnao / Regional Field Site Placeholder]",
  },
};

export interface CauseInitiative {
  id: string;
  number: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  href: string;
  plateCode: string;
  tone: "river" | "terracotta" | "sand" | "ink";
  imageCaption: string;
}

/**
 * NOTE: Initiatives are editable structural placeholders only.
 * Do not invent causes — replace strictly with SGHHF's verified programmes.
 */
export const ourWorkSectionData = {
  sectionCode: "03 // OUR INITIATIVES",
  sectionCodeHi: "03 // हमारी पहलें",
  headlineLines: ["MAIN AREAS", "OF WORK."],
  headlineLinesHi: ["कार्य के", "प्रमुख क्षेत्र।"],
  intro:
    "[Editable Note: Replace the image-led initiatives below strictly with Shree Ganga Helping Hands Foundation's verified programmes.]",
  introHi:
    "[संपादनीय टिप्पणी: नीचे दी गई पहलों को केवल संस्था के सत्यापित कार्यक्रमों से बदलें।]",
  initiatives: [
    {
      id: "cause-01",
      number: "01",
      title: "[Verified Initiative 01 — Editable Title]",
      titleHi: "[सत्यापित पहल 01 — संपादनीय शीर्षक]",
      description:
        "[Editable summary describing verified initiative 01, local context, and how community members participate.]",
      descriptionHi:
        "[संपादनीय विवरण: पहली सत्यापित पहल, स्थानीय आवश्यकता और सामुदायिक सहभागिता का संक्षिप्त विवरण।]",
      href: "/our-work/initiative-field-dossier-01",
      plateCode: "INITIATIVE 01",
      tone: "river",
      imageCaption: "[PHOTOGRAPH PLACEHOLDER: Documentary frame for Initiative 01.]",
    },
    {
      id: "cause-02",
      number: "02",
      title: "[Verified Initiative 02 — Editable Title]",
      titleHi: "[सत्यापित पहल 02 — संपादनीय शीर्षक]",
      description:
        "[Editable summary describing verified initiative 02 and ongoing community support on the ground.]",
      descriptionHi:
        "[संपादनीय विवरण: दूसरी सत्यापित पहल और ज़मीनी स्तर पर चल रहे सहयोग का संक्षिप्त विवरण।]",
      href: "/our-work/initiative-field-dossier-02",
      plateCode: "INITIATIVE 02",
      tone: "terracotta",
      imageCaption: "[PHOTOGRAPH PLACEHOLDER: Documentary frame for Initiative 02.]",
    },
    {
      id: "cause-03",
      number: "03",
      title: "[Verified Initiative 03 — Editable Title]",
      titleHi: "[सत्यापित पहल 03 — संपादनीय शीर्षक]",
      description:
        "[Editable summary describing verified initiative 03, local outreach, and volunteer coordination.]",
      descriptionHi:
        "[संपादनीय विवरण: तीसरी सत्यापित पहल और स्थानीय पहुँच का संक्षिप्त विवरण।]",
      href: "/our-work/initiative-field-dossier-03",
      plateCode: "INITIATIVE 03",
      tone: "ink",
      imageCaption: "[PHOTOGRAPH PLACEHOLDER: Documentary frame for Initiative 03.]",
    },
    {
      id: "cause-04",
      number: "04",
      title: "[Verified Initiative 04 — Editable Title]",
      titleHi: "[सत्यापित पहल 04 — संपादनीय शीर्षक]",
      description:
        "[Editable summary describing verified initiative 04 or seasonal community relief and support drives.]",
      descriptionHi:
        "[संपादनीय विवरण: चौथी सत्यापित पहल या मौसमी राहत एवं सहयोग अभियान का विवरण।]",
      href: "/our-work/initiative-field-dossier-04",
      plateCode: "INITIATIVE 04",
      tone: "river",
      imageCaption: "[PHOTOGRAPH PLACEHOLDER: Documentary frame for Initiative 04.]",
    },
  ] satisfies CauseInitiative[],
};

export interface ImpactMetricPlaceholder {
  id: string;
  index: string;
  category: string;
  categoryHi: string;
  valuePlaceholder: string;
  explanation: string;
  explanationHi: string;
  statusTag: string;
}

export const impactData: {
  sectionCode: string;
  sectionCodeHi: string;
  headlineLines: string[];
  headlineLinesHi: string[];
  verificationNotice: string;
  verificationNoticeHi: string;
  metrics: ImpactMetricPlaceholder[];
} = {
  sectionCode: "02 // OUR IMPACT",
  sectionCodeHi: "02 // हमारा प्रभाव",
  headlineLines: ["MEASURED BY", "REAL LIVES,", "NOT CLAIMS."],
  headlineLinesHi: ["दावों से नहीं,", "वास्तविक जीवन में", "बदलाव से मापन।"],
  verificationNotice:
    "UNPOPULATED PLACEHOLDERS — Replace strictly with verified and audited SGHHF records.",
  verificationNoticeHi:
    "असत्यापित प्लेसहोल्डर — इन्हें केवल संस्था के सत्यापित एवं ऑडिट किए गए अभिलेखों से ही भरें।",
  metrics: [
    {
      id: "beneficiaries",
      index: "01",
      category: "People & Families Reached",
      categoryHi: "लाभार्थी व्यक्ति एवं परिवार",
      valuePlaceholder: "[ — ]",
      explanation:
        "[Editable explanation: Verified count of individuals and families supported across recorded initiatives.]",
      explanationHi:
        "[संपादनीय विवरण: दर्ज की गई पहलों के माध्यम से सहयोग प्राप्त व्यक्तियों और परिवारों की सत्यापित संख्या।]",
      statusTag: "PENDING VERIFICATION",
    },
    {
      id: "initiatives",
      index: "02",
      category: "Initiatives & Drives Completed",
      categoryHi: "पूर्ण पहल एवं अभियान",
      valuePlaceholder: "[ — ]",
      explanation:
        "[Editable explanation: Documented community drives and ongoing field programmes logged by SGHHF.]",
      explanationHi:
        "[संपादनीय विवरण: संस्था द्वारा दर्ज सामुदायिक अभियानों और सक्रिय कार्यक्रमों की संख्या।]",
      statusTag: "PENDING VERIFICATION",
    },
    {
      id: "communities",
      index: "03",
      category: "Communities & Clusters",
      categoryHi: "समुदाय एवं क्षेत्र",
      valuePlaceholder: "[ — ]",
      explanation:
        "[Editable explanation: Villages, wards, and neighbourhoods where regular outreach takes place.]",
      explanationHi:
        "[संपादनीय विवरण: वे गाँव, वार्ड और बस्तियाँ जहाँ नियमित रूप से कार्य किया जाता है।]",
      statusTag: "PENDING VERIFICATION",
    },
    {
      id: "volunteers",
      index: "04",
      category: "Active Volunteers",
      categoryHi: "सक्रिय स्वयंसेवक",
      valuePlaceholder: "[ — ]",
      explanation:
        "[Editable explanation: Verified community volunteers contributing time, logistics, and care.]",
      explanationHi:
        "[संपादनीय विवरण: समय, सहयोग और सेवा देने वाले सत्यापित स्वयंसेवकों की संख्या।]",
      statusTag: "PENDING VERIFICATION",
    },
  ],
};

export const storiesSectionMeta = {
  sectionCode: "04 // STORIES FROM THE GROUND",
  sectionCodeHi: "04 // ज़मीनी कहानियाँ",
  headlineLines: ["STORIES FROM", "THE GROUND."],
  headlineLinesHi: ["ज़मीन से जुड़ी", "सच्ची कहानियाँ।"],
  ctaLabel: "Read Full Story",
  ctaLabelHi: "पूरी कहानी पढ़ें",
  archiveLabel: "View All Stories & Gallery",
  archiveLabelHi: "सभी कहानियाँ एवं गैलरी",
};

export const getInvolvedBanner = {
  sectionCode: "05 // GET INVOLVED",
  sectionCodeHi: "05 // सहभागिता",
  headlineLines: ["JOIN THE", "MOVEMENT", "OF CARE."],
  headlineLinesHi: ["सेवा और बदलाव", "की इस पहल", "से जुड़ें।"],
  bodyPlaceholder:
    "[Editable Invitation: Whether you contribute your time on the ground, collaborate as an institutional partner, or support our work directly, your participation builds lasting community resilience.]",
  bodyPlaceholderHi:
    "[संपादनीय निमंत्रण: स्वयंसेवा, संस्थागत साझेदारी या प्रत्यक्ष सहयोग के माध्यम से Shree Ganga Helping Hands Foundation के साथ जुड़ें।]",
  pathways: [
    {
      index: "01",
      title: "Donate Directly",
      titleHi: "प्रत्यक्ष सहयोग / दान",
      description: "[Verified PNB banking details & transparent stewardship.]",
      descriptionHi: "[सत्यापित बैंक विवरण एवं पारदर्शी उपयोग।]",
      href: "/donate",
    },
    {
      index: "02",
      title: "Volunteer With Us",
      titleHi: "स्वयंसेवक बनें",
      description: "[Field support, documentation, and local coordination.]",
      descriptionHi: "[क्षेत्रीय सहयोग, दस्तावेज़ीकरण और समन्वय।]",
      href: "/volunteer",
    },
    {
      index: "03",
      title: "Partner With SGHHF",
      titleHi: "साझेदारी करें",
      description: "[Civic, educational, and institutional collaboration.]",
      descriptionHi: "[नागरिक, शैक्षणिक और संस्थागत सहयोग।]",
      href: "/partnerships",
    },
  ],
};

export const cinematicClosingContent = {
  plateCode: "CLOSING FRAME // SHREE GANGA HELPING HANDS FOUNDATION",
  statementLines: ["CHANGE BEGINS", "WHEN WE", "CARE."],
  statementLinesHi: ["बदलाव तब शुरू होता है", "जब हम", "संभाल करते हैं।"],
  supportingCopy:
    "Every helping hand makes a difference. Together, through steady community care and shared dignity, we can build a better tomorrow.",
  supportingCopyHi:
    "हर सहयोगी हाथ मायने रखता है। सामुदायिक संभाल और साझी गरिमा के साथ हम एक बेहतर कल का निर्माण कर सकते हैं।",
  finalEyebrow: "SHREE GANGA HELPING HANDS FOUNDATION",
  finalEyebrowHi: "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन",
  finalHeadline: "BE PART OF THE CHANGE.",
  finalHeadlineHi: "इस बदलाव का हिस्सा बनें।",
  primaryCta: {
    label: "Support Our Work",
    labelHi: "हमारे कार्य में सहयोग करें",
    href: "/donate",
  },
  secondaryCta: {
    label: "Get Involved",
    labelHi: "सहभागिता करें",
    href: "/volunteer",
  },
  imageCaptionPlaceholder:
    "[DOCUMENTARY CLOSING PLATE: Replace with a full-bleed authentic photograph from SGHHF community work.]",
};

/**
 * VERIFIED BANKING INFORMATION FROM SUPPLIED AWARENESS POSTER
 * Keep official bank name, branch, account number, and IFSC untranslated.
 * Keep Registered Account Holder Name as an editable placeholder until confirmed.
 */
export const donationBankDetails = {
  sectionCode: "DIRECT DONATION & BANKING",
  sectionCodeHi: "प्रत्यक्ष सहयोग एवं बैंक विवरण",
  heading: "Direct banking details.",
  headingHi: "प्रत्यक्ष बैंक विवरण।",
  verifiedNotice: "Verified Bank Details (from official awareness poster)",
  verifiedNoticeHi: "सत्यापित बैंक विवरण (संस्था के आधिकारिक पोस्टर के अनुसार)",
  pendingNotice:
    "Pending Confirmation — Do not assume tax exemption or unconfirmed holder details",
  pendingNoticeHi:
    "पुष्टि लंबित — खाताधारक नाम व कर छूट विवरण पुष्टि के बाद ही जोड़ें",
  verified: {
    bankName: "Punjab National Bank (PNB)",
    branch: "Bhagwant Nagar, Unnao (UP)",
    accountNumber: "05900021000007411",
    ifscCode: "PUNB0059000",
  },
  editablePlaceholders: {
    accountHolderName:
      "[Registered Account Holder Name — Editable Placeholder Pending Confirmation]",
    upiPlaceholderNote:
      "[Official UPI QR Code Placeholder — Upload verified SGHHF QR image once confirmed]",
    instructions: [
      "[Instruction 01: Use NEFT, IMPS, RTGS, or branch deposit with the verified Punjab National Bank details shown alongside.]",
      "[Instruction 02: Confirm the registered account holder name with SGHHF prior to initiating institutional or large transfers.]",
      "[Instruction 03: Share your transfer reference via the Contact page if you require an acknowledgement receipt.]",
    ],
  },
};

export const contactInfo = {
  officeAddressPlaceholder:
    "[Registered Office Address Placeholder — Unnao / Regional Office Details Pending Confirmation]",
  fieldOfficePlaceholder:
    "[Field Coordination Centre Placeholder — Optional Secondary Location]",
  emailPlaceholder: "contact@[domain-placeholder].org",
  volunteerEmailPlaceholder: "volunteer@[domain-placeholder].org",
  phonePlaceholder: "+91 [00000 00000] (Placeholder)",
  officeHoursPlaceholder: "[Monday – Saturday · 10:00 AM – 6:00 PM IST]",
  socialLinks: [
    { label: "Instagram", href: "#social-instagram-placeholder", handle: "@[sghhf_placeholder]" },
    { label: "YouTube", href: "#social-youtube-placeholder", handle: "SGHHF Documentary Archive" },
    { label: "LinkedIn", href: "#social-linkedin-placeholder", handle: "Shree Ganga Helping Hands" },
    { label: "X / Bulletin", href: "#social-x-placeholder", handle: "@[sghhf_updates]" },
  ],
};

export const aboutContent = {
  historyHeading: "Organisation History & Origins",
  historyHeadingHi: "संस्था का इतिहास एवं आरंभ",
  historyParagraphs: [
    "[History Placeholder 01: Document the founding journey of Shree Ganga Helping Hands Foundation—when the initiative began, the people who convened the first effort, and the community needs in Unnao / Uttar Pradesh or beyond that shaped it.]",
    "[History Placeholder 02: Outline how early local solidarity evolved into structured community work built on trust and accountability.]",
  ],
  vision: {
    label: "Vision",
    labelHi: "दृष्टि (Vision)",
    statement:
      "[Editable Vision Placeholder: Articulating the long-term society Shree Ganga Helping Hands Foundation works toward—where compassion, dignity, and community support are accessible to all.]",
  },
  mission: {
    label: "Mission",
    labelHi: "मिशन (Mission)",
    statement:
      "[Editable Mission Placeholder: Detailing how SGHHF mobilises volunteers, local participation, and transparent stewardship to support multiple community causes.]",
  },
  values: [
    {
      index: "01",
      title: "[Core Value 01 — Dignity First]",
      description:
        "[Editable Value Description: Replace with SGHHF's first guiding principle for respectful community engagement.]",
    },
    {
      index: "02",
      title: "[Core Value 02 — Transparent Stewardship]",
      description:
        "[Editable Value Description: Replace with SGHHF's commitment to honest accounting and verified public records.]",
    },
    {
      index: "03",
      title: "[Core Value 03 — Collective Care]",
      description:
        "[Editable Value Description: Replace with SGHHF's belief in participatory, citizen-led solidarity.]",
    },
    {
      index: "04",
      title: "[Core Value 04 — Sustained Continuity]",
      description:
        "[Editable Value Description: Replace with SGHHF's focus on steady long-term presence rather than one-off publicity.]",
    },
  ],
};

export const supportContent = {
  intro:
    "[Editable Support & Stewardship Intro: Contributions sustain verified community drives and ongoing field care. Verified Punjab National Bank details from SGHHF's poster are provided below, while unconfirmed registration or tax details remain clearly marked as placeholders.]",
  suggestedTiersPlaceholder: [
    {
      amount: "₹[1,500]",
      label: "[Tier 01 Placeholder]",
      note: "[Placeholder: Describe practical community support equivalent once verified.]",
    },
    {
      amount: "₹[5,000]",
      label: "[Tier 02 Placeholder]",
      note: "[Placeholder: Describe programme support equivalent once verified.]",
    },
    {
      amount: "₹[15,000]",
      label: "[Tier 03 Placeholder]",
      note: "[Placeholder: Describe sustained monthly community drive support once verified.]",
    },
  ],
  transparencyMetricsPlaceholder: [
    {
      label: "Direct Programme Allocation",
      value: "[XX%]",
      note: "[To be linked to audited Income & Expenditure statement]",
    },
    {
      label: "Field Logistics & Operations",
      value: "[XX%]",
      note: "[To be linked to audited financial report]",
    },
    {
      label: "Governance & Administration",
      value: "[XX%]",
      note: "[To be linked to audited financial report]",
    },
  ],
};

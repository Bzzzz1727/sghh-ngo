export interface UpdateItem {
  id: string;
  datePlaceholder: string;
  type: "Recent Activity" | "Announcement" | "Upcoming Event" | "Campaign Update";
  typeHi: string;
  title: string;
  titleHi: string;
  locationOrMedium: string;
  summaryPlaceholder: string;
  summaryPlaceholderHi: string;
}

export interface LeadershipMember {
  id: string;
  index: string;
  name: string;
  designation: string;
  designationHi: string;
  imageSrc?: string;
  imageAlt?: string;
  plateCode: string;
}

export interface ReservedDocumentSlot {
  id: string;
  code: string;
  title: string;
  status: string;
  note: string;
}

export const updatesData: UpdateItem[] = [
  {
    id: "upd-01",
    datePlaceholder: "[DD MMM YYYY]",
    type: "Announcement",
    typeHi: "घोषणा",
    title: "[Announcement Placeholder 01 — Public Archive & Digital Portal Notice]",
    titleHi: "[घोषणा प्लेसहोल्डर 01 — संस्थागत पोर्टल एवं सूचना]",
    locationOrMedium: "[Foundation Bulletin]",
    summaryPlaceholder:
      "[Editable summary: Replace with official announcement from SGHHF leadership regarding new programmes or seasonal schedules.]",
    summaryPlaceholderHi:
      "[संपादनीय सारांश: संस्था की नई पहलों या मौसमी कार्यक्रमों से जुड़ी आधिकारिक घोषणा यहाँ लिखें।]",
  },
  {
    id: "upd-02",
    datePlaceholder: "[DD MMM YYYY]",
    type: "Upcoming Event",
    typeHi: "आगामी कार्यक्रम",
    title: "[Upcoming Event Placeholder 02 — Community Listening Circle & Orientation]",
    titleHi: "[आगामी कार्यक्रम प्लेसहोल्डर 02 — सामुदायिक संवाद एवं उन्मुखीकरण]",
    locationOrMedium: "[Unnao / Field Hub Placeholder]",
    summaryPlaceholder:
      "[Editable summary: Date, venue, and registration details for upcoming volunteer orientation or community gathering.]",
    summaryPlaceholderHi:
      "[संपादनीय सारांश: आगामी स्वयंसेवक उन्मुखीकरण या सामुदायिक सभा की तिथि, स्थान और विवरण।]",
  },
  {
    id: "upd-03",
    datePlaceholder: "[DD MMM YYYY]",
    type: "Recent Activity",
    typeHi: "हालिया गतिविधि",
    title: "[Recent Activity Placeholder 03 — Neighbourhood Outreach Dispatch]",
    titleHi: "[हालिया गतिविधि प्लेसहोल्डर 03 — क्षेत्रीय सहयोग अभियान]",
    locationOrMedium: "[Regional Desk]",
    summaryPlaceholder:
      "[Editable summary: Short factual update summarising recent field activities and volunteer participation.]",
    summaryPlaceholderHi:
      "[संपादनीय सारांश: हाल की ज़मीनी गतिविधियों और सामुदायिक सहभागिता का संक्षिप्त विवरण।]",
  },
  {
    id: "upd-04",
    datePlaceholder: "[DD MMM YYYY]",
    type: "Campaign Update",
    typeHi: "अभियान अपडेट",
    title: "[Campaign Update Placeholder 04 — Seasonal Drive Milestone Note]",
    titleHi: "[अभियान अपडेट प्लेसहोल्डर 04 — मौसमी अभियान की प्रगति]",
    locationOrMedium: "[Campaign Coordination]",
    summaryPlaceholder:
      "[Editable summary: Progress bulletin and next milestones for active SGHHF community campaigns.]",
    summaryPlaceholderHi:
      "[संपादनीय सारांश: सक्रिय सामुदायिक अभियानों की प्रगति और आगामी चरणों की जानकारी।]",
  },
];

export const leadershipMembersData: LeadershipMember[] = [
  {
    id: "lead-01",
    index: "01",
    name: "Anoop Kumar Tiwari",
    designation: "President",
    designationHi: "अध्यक्ष",
    imageSrc: "/images/leadership-anoop-tiwari.jpg",
    imageAlt:
      "Anoop Kumar Tiwari, President of Shree Ganga Helping Hands Foundation",
    plateCode: "SGHHF // 01",
  },
  {
    id: "lead-02",
    index: "02",
    name: "Mahesh Kumar Trivedi",
    designation: "Treasurer",
    designationHi: "कोषाध्यक्ष",
    imageSrc: "/images/leadership-mahesh-trivedi.jpg",
    imageAlt:
      "Mahesh Kumar Trivedi, Treasurer of Shree Ganga Helping Hands Foundation",
    plateCode: "SGHHF // 02",
  },
  {
    id: "lead-03",
    index: "03",
    name: "Adv. Anupam Tiwari",
    designation: "Founder & Secretary",
    designationHi: "संस्थापक एवं सचिव",
    imageSrc: "/images/leadership-anupam-tiwari.jpg",
    imageAlt:
      "Adv. Anupam Tiwari, Founder and Secretary of Shree Ganga Helping Hands Foundation",
    plateCode: "SGHHF // 03",
  },
];

export const reservedTransparencySlots: ReservedDocumentSlot[] = [
  {
    id: "slot-12a",
    code: "TAX REGISTRATION // 12A",
    title: "12A Registration Certificate",
    status: "Reserved — Document Pending Upload",
    note: "SGHHF holds 12A registration. The official certificate copy and registration details will be published here once supplied.",
  },
  {
    id: "slot-80g",
    code: "TAX REGISTRATION // 80G",
    title: "80G Registration Certificate",
    status: "Reserved — Document Pending Upload",
    note: "SGHHF holds 80G registration. The official certificate copy and validity details will be published here once supplied.",
  },
  {
    id: "slot-reports",
    code: "FUTURE ARCHIVE // STATEMENTS",
    title: "Annual Reports & Financial Statements",
    status: "Not Currently Prepared",
    note: "The foundation does not currently prepare annual reports or published financial statements. Future documents will be archived in this space.",
  },
];

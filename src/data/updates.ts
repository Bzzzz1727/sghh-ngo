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

export interface TeamMemberPlaceholder {
  id: string;
  namePlaceholder: string;
  rolePlaceholder: string;
  group: "Trustees & Governance" | "Field Leadership" | "Advisory & Volunteers";
  bioPlaceholder: string;
  plateCode: string;
}

export interface AnnualReportPlaceholder {
  id: string;
  fiscalYear: string;
  title: string;
  status: "Placeholder — Pending Upload";
  fileMeta: string;
  highlightsPlaceholder: string;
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

export const teamMembersData: TeamMemberPlaceholder[] = [
  {
    id: "team-01",
    namePlaceholder: "[Founder / Trustee Name Placeholder 01]",
    rolePlaceholder: "[Managing Trustee / Chairperson — Placeholder]",
    group: "Trustees & Governance",
    bioPlaceholder:
      "[Editable Bio Placeholder: Brief background, founding vision, and governance responsibilities.]",
    plateCode: "TEAM-01",
  },
  {
    id: "team-02",
    namePlaceholder: "[Trustee Name Placeholder 02]",
    rolePlaceholder: "[Trustee & Finance Stewardship — Placeholder]",
    group: "Trustees & Governance",
    bioPlaceholder:
      "[Editable Bio Placeholder: Oversight of compliance, audit reporting, and transparency protocols.]",
    plateCode: "TEAM-02",
  },
  {
    id: "team-03",
    namePlaceholder: "[Coordinator Name Placeholder 03]",
    rolePlaceholder: "[Director of Field Programmes — Placeholder]",
    group: "Field Leadership",
    bioPlaceholder:
      "[Editable Bio Placeholder: Leading daily field teams, community consultations, and project documentation.]",
    plateCode: "TEAM-03",
  },
  {
    id: "team-04",
    namePlaceholder: "[Coordinator Name Placeholder 04]",
    rolePlaceholder: "[Volunteer & Community Liaison — Placeholder]",
    group: "Field Leadership",
    bioPlaceholder:
      "[Editable Bio Placeholder: Onboarding volunteers, coordinating regional drives, and maintaining local partnerships.]",
    plateCode: "TEAM-04",
  },
  {
    id: "team-05",
    namePlaceholder: "[Advisor / Documentary Lead Placeholder 05]",
    rolePlaceholder: "[Research & Documentation Advisor — Placeholder]",
    group: "Advisory & Volunteers",
    bioPlaceholder:
      "[Editable Bio Placeholder: Supporting ethical storytelling, consent protocols, and impact verification.]",
    plateCode: "TEAM-05",
  },
  {
    id: "team-06",
    namePlaceholder: "[Regional Volunteer Lead Placeholder 06]",
    rolePlaceholder: "[Regional Volunteer Coordinator — Placeholder]",
    group: "Advisory & Volunteers",
    bioPlaceholder:
      "[Editable Bio Placeholder: Mobilising neighbourhood volunteers and grassroots logistics.]",
    plateCode: "TEAM-06",
  },
];

export const annualReportsData: AnnualReportPlaceholder[] = [
  {
    id: "rep-2025-26",
    fiscalYear: "FY [2025–2026]",
    title: "Annual Activity & Audited Financial Report [Placeholder]",
    status: "Placeholder — Pending Upload",
    fileMeta: "PDF · [Size Placeholder] · Hindi / English",
    highlightsPlaceholder:
      "[Placeholder: Replace with summary of verified programmes, audited income/expenditure statements, and trustee sign-off.]",
  },
  {
    id: "rep-2024-25",
    fiscalYear: "FY [2024–2025]",
    title: "Annual Activity & Audited Financial Report [Placeholder]",
    status: "Placeholder — Pending Upload",
    fileMeta: "PDF · [Size Placeholder] · English",
    highlightsPlaceholder:
      "[Placeholder: Replace with previous year's verified report link once uploaded to /public/reports/.]",
  },
  {
    id: "rep-charter",
    fiscalYear: "GOVERNANCE",
    title: "Foundation Charter, Registration & Compliance Dossier [Placeholder]",
    status: "Placeholder — Pending Upload",
    fileMeta: "PDF · [Size Placeholder] · Statutory Record",
    highlightsPlaceholder:
      "[Placeholder: Space for Trust Deed / MOA summary and verified statutory records.]",
  },
];

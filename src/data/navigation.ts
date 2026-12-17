export interface NavItem {
  label: string;
  labelHi: string;
  href: string;
  isCta?: boolean;
}

export interface FullscreenIndexItem {
  index: string;
  label: string;
  labelHi: string;
  href: string;
}

export const topNavigation: NavItem[] = [
  { label: "About", labelHi: "परिचय", href: "/about" },
  { label: "Initiatives", labelHi: "हमारा कार्य", href: "/our-work" },
  { label: "Impact", labelHi: "प्रभाव", href: "/our-impact" },
  { label: "Stories", labelHi: "कहानियाँ", href: "/stories" },
  { label: "Get Involved", labelHi: "सहभागिता", href: "/get-involved" },
  { label: "Donate", labelHi: "दान करें", href: "/donate", isCta: true },
];

export const fullscreenIndexLinks: FullscreenIndexItem[] = [
  { index: "01", label: "HOME", labelHi: "मुख्य पृष्ठ", href: "/" },
  { index: "02", label: "ABOUT US", labelHi: "संस्था परिचय", href: "/about" },
  { index: "03", label: "OUR INITIATIVES", labelHi: "हमारा कार्य", href: "/our-work" },
  { index: "04", label: "OUR IMPACT", labelHi: "हमारा प्रभाव", href: "/our-impact" },
  { index: "05", label: "STORIES & MOMENTS", labelHi: "कहानियाँ एवं पल", href: "/stories" },
  { index: "06", label: "GET INVOLVED", labelHi: "सहभागिता", href: "/get-involved" },
  { index: "07", label: "DONATE", labelHi: "दान करें", href: "/donate" },
];

export const secondaryIndexLinks = [
  { label: "Gallery & Media", labelHi: "गैलरी एवं मीडिया", href: "/gallery" },
  { label: "Campaigns", labelHi: "अभियान", href: "/campaigns" },
  { label: "Mission & Vision", labelHi: "मिशन एवं दृष्टि", href: "/mission-vision" },
  { label: "Our Team", labelHi: "हमारी टीम", href: "/team" },
  { label: "News & Events", labelHi: "समाचार एवं कार्यक्रम", href: "/news-events" },
  { label: "Annual Reports", labelHi: "वार्षिक रिपोर्ट", href: "/annual-reports" },
  { label: "Volunteer", labelHi: "स्वयंसेवा", href: "/volunteer" },
  { label: "Partnerships", labelHi: "साझेदारी", href: "/partnerships" },
  { label: "Support & Transparency", labelHi: "पारदर्शिता", href: "/support-us" },
  { label: "Contact", labelHi: "संपर्क", href: "/contact" },
];

export const footerNavigation = {
  primary: [
    { label: "About Us", labelHi: "संस्था परिचय", href: "/about" },
    { label: "Our Initiatives", labelHi: "हमारा कार्य", href: "/our-work" },
    { label: "Our Impact", labelHi: "हमारा प्रभाव", href: "/our-impact" },
    { label: "Stories", labelHi: "कहानियाँ", href: "/stories" },
    { label: "Get Involved", labelHi: "सहभागिता", href: "/get-involved" },
  ],
  records: [
    { label: "Gallery & Media", labelHi: "गैलरी एवं मीडिया", href: "/gallery" },
    { label: "Annual Reports", labelHi: "वार्षिक रिपोर्ट", href: "/annual-reports" },
    { label: "News & Events", labelHi: "समाचार एवं कार्यक्रम", href: "/news-events" },
    { label: "Support & Transparency", labelHi: "पारदर्शिता", href: "/support-us" },
    { label: "Contact Us", labelHi: "संपर्क करें", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", labelHi: "गोपनीयता नीति", href: "/privacy-policy" },
    { label: "Terms & Conditions", labelHi: "नियम एवं शर्तें", href: "/terms" },
  ],
};

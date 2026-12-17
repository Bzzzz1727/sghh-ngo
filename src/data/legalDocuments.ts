export interface LegalSection {
  number: string;
  heading: string;
  headingHi: string;
  paragraphs: string[];
  paragraphsHi: string[];
  bullets?: { en: string; hi: string }[];
  actionLink?: {
    type: "whatsapp" | "donate" | "privacy" | "terms";
    label: string;
    labelHi: string;
    href: string;
  };
}

export const privacyPolicyData = {
  code: "GOVERNANCE // PRIVACY POLICY",
  codeHi: "प्रशासन // गोपनीयता नीति",
  title: "Privacy Policy",
  titleHi: "गोपनीयता नीति",
  subtitle:
    "How Shree Ganga Helping Hands Foundation (SGHHF) collects, handles, and responds to personal information submitted through this website.",
  subtitleHi:
    "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन (SGHHF) इस वेबसाइट के माध्यम से प्राप्त व्यक्तिगत जानकारी को किस प्रकार एकत्र करता है, सहेजता है और उसका उपयोग करता है।",
  intro:
    "Shree Ganga Helping Hands Foundation (SGHHF) respects the privacy of volunteers, partners, supporters, and visitors who communicate with us through this website. This policy explains in plain language what information we collect through our website forms, why we collect it, who manages it, and how you can contact us regarding your details.",
  introHi:
    "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन (SGHHF) इस वेबसाइट के माध्यम से हमसे जुड़ने वाले स्वयंसेवकों, साझेदारों, समर्थकों और आगंतुकों की गोपनीयता का सम्मान करता है। यह नीति सरल शब्दों में बताती है कि हम वेबसाइट फ़ॉर्म के माध्यम से कौन-सी जानकारी एकत्र करते हैं, उसका उपयोग क्यों किया जाता है, उसकी देखरेख कौन करता है और आप अपने विवरण के संबंध में हमसे कैसे संपर्क कर सकते हैं।",
  sections: [
    {
      number: "01",
      heading: "Information We Collect",
      headingHi: "हम कौन-सी जानकारी एकत्र करते हैं",
      paragraphs: [
        "We collect only the information you voluntarily submit when you fill out a form or reach out to us through the website:",
      ],
      paragraphsHi: [
        "हम केवल वही जानकारी एकत्र करते हैं जिसे आप वेबसाइट पर किसी फ़ॉर्म को भरते समय या हमसे संपर्क करते समय स्वेच्छा से प्रदान करते हैं:",
      ],
      bullets: [
        {
          en: "Basic personal and contact details submitted through our volunteer, partnership, and contact forms—such as your full name, email address, phone number, city, and organisation or affiliation details.",
          hi: "स्वयंसेवक, साझेदारी और संपर्क फ़ॉर्म के माध्यम से दी गई बुनियादी व्यक्तिगत एवं संपर्क जानकारी—जैसे आपका पूरा नाम, ईमेल पता, फ़ोन नंबर, शहर तथा संस्था या संगठन का विवरण।",
        },
        {
          en: "Volunteer resumes and portfolio or work-sample files uploaded or provided through the volunteer application form.",
          hi: "स्वयंसेवक आवेदन फ़ॉर्म के माध्यम से अपलोड या प्रस्तुत किए गए बायोडाटा (रिज्यूमे) और पोर्टफोलियो या कार्य-नमूना फ़ाइलें।",
        },
        {
          en: "Information you voluntarily share in free-text fields, including your skills, experience, motivation for volunteering, partnership proposals, and enquiry messages.",
          hi: "संदेश, कौशल, अनुभव, स्वयंसेवा की प्रेरणा और साझेदारी प्रस्तावों जैसे विवरणों में आपके द्वारा स्वेच्छा से लिखी गई जानकारी।",
        },
      ],
    },
    {
      number: "02",
      heading: "Purpose of Collection",
      headingHi: "जानकारी एकत्र करने का उद्देश्य",
      paragraphs: [
        "Personal information submitted on this website is used solely for legitimate organisational and communication purposes:",
      ],
      paragraphsHi: [
        "इस वेबसाइट पर प्रस्तुत व्यक्तिगत जानकारी का उपयोग केवल संस्थागत एवं संवाद संबंधी वैध उद्देश्यों के लिए किया जाता है:",
      ],
      bullets: [
        {
          en: "Processing and reviewing volunteer applications.",
          hi: "स्वयंसेवक आवेदनों की समीक्षा और प्रक्रिया करना।",
        },
        {
          en: "Reviewing resumes, portfolios, and skills to match applicants with suitable volunteering opportunities.",
          hi: "उपयुक्त स्वयंसेवा अवसरों के लिए आवेदकों के रिज्यूमे, पोर्टफोलियो और कौशल की समीक्षा करना।",
        },
        {
          en: "Responding to general enquiries, referrals, and institutional or community partnership proposals.",
          hi: "सामान्य प्रश्नों, संदर्भों और संस्थागत या सामुदायिक साझेदारी प्रस्तावों का उत्तर देना।",
        },
        {
          en: "Coordinating foundation activities, volunteer outreach, and ongoing communication with applicants and collaborators.",
          hi: "फाउंडेशन की गतिविधियों, क्षेत्रीय अभियानों तथा आवेदकों व सहयोगियों के साथ आवश्यक संवाद का समन्वय करना।",
        },
      ],
    },
    {
      number: "03",
      heading: "Retention of Applications & Files",
      headingHi: "आवेदनों एवं फ़ाइलों का संरक्षण",
      paragraphs: [
        "SGHHF may retain volunteer applications, resumes, portfolios, and enquiry records so that applicants can be considered for suitable volunteering opportunities or community activities in the future.",
        "No fixed retention period has been established at this time, so we do not promise a specific deletion timeline. You may request review or deletion of your submitted information at any point using the WhatsApp contact channel listed below.",
      ],
      paragraphsHi: [
        "SGHHF स्वयंसेवक आवेदनों, रिज्यूमे, पोर्टफोलियो और संपर्क विवरण को इसलिए सहेज सकता है ताकि भविष्य में उपयुक्त स्वयंसेवा अवसरों या सामुदायिक गतिविधियों के लिए आवेदकों पर विचार किया जा सके।",
        "वर्तमान में डेटा रखने की कोई निश्चित समयावधि तय नहीं की गई है, इसलिए हम किसी निर्धारित अवधि के बाद स्वतः हटाने का कोई आश्वासन नहीं देते हैं। आप नीचे दिए गए व्हाट्सऐप संपर्क माध्यम से किसी भी समय अपनी जानकारी देखने, सुधारने या हटाने का अनुरोध कर सकते हैं।",
      ],
    },
    {
      number: "04",
      heading: "Responsible Person",
      headingHi: "उत्तरदायी पदाधिकारी",
      paragraphs: [
        "Adv. Anupam Tiwari, Founder & Secretary of Shree Ganga Helping Hands Foundation, is responsible for overseeing website enquiries and managing information submitted through this website.",
      ],
      paragraphsHi: [
        "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन के संस्थापक एवं सचिव, एडवोकेट अनुपम तिवारी, वेबसाइट पर प्राप्त पूछताछ और प्रस्तुत जानकारी के प्रबंधन के लिए उत्तरदायी हैं।",
      ],
    },
    {
      number: "05",
      heading: "Data Handling & Access",
      headingHi: "डेटा संचालन एवं पहुँच",
      paragraphs: [
        "Submitted information is accessed only by authorised SGHHF personnel who need it for legitimate organisational work, such as reviewing applications, replying to enquiries, or coordinating community activities.",
        "We take reasonable care to handle your personal information respectfully and limit unnecessary sharing. SGHHF does not sell or trade personal details and limits sharing outside the organisation except where reasonably needed to process or respond to your submission or where required by law.",
      ],
      paragraphsHi: [
        "प्रस्तुत जानकारी तक केवल उन्हीं अधिकृत SGHHF पदाधिकारियों और टीम सदस्यों की पहुँच होती है जिन्हें आवेदन की समीक्षा, पूछताछ का उत्तर देने या सामुदायिक गतिविधियों के समन्वय जैसे वैध संस्थागत कार्यों के लिए इसकी आवश्यकता होती है।",
        "हम आपकी व्यक्तिगत जानकारी को संवेदनशीलता और सावधानी के साथ संभालते हैं तथा अनावश्यक साझाकरण को सीमित रखते हैं। SGHHF व्यक्तिगत विवरण न तो बेचता है और न ही किसी को व्यापारिक रूप से उपलब्ध कराता है; केवल आपके आवेदन/संदेश पर कार्रवाई करने या कानूनी आवश्यकता होने पर ही सीमित स्तर पर इसे साझा किया जा सकता है।",
      ],
    },
    {
      number: "06",
      heading: "Requests for Access, Correction, or Deletion",
      headingHi: "जानकारी देखने, सुधारने या हटाने का अनुरोध",
      paragraphs: [
        "If you wish to request access to, correction of, or deletion of personal information you have submitted to Shree Ganga Helping Hands Foundation, please message our official WhatsApp number (+91 9519500900) directly.",
        "Before processing an access, correction, or deletion request, SGHHF may verify the identity of the person making the request through WhatsApp (for example, by confirming details previously submitted in your application or enquiry) to protect personal information against unauthorised requests. Requests are handled manually, and SGHHF does not promise an automatic or fixed response time.",
      ],
      paragraphsHi: [
        "यदि आप श्री गंगा हेल्पिंग हैंड्स फाउंडेशन को प्रस्तुत अपनी किसी व्यक्तिगत जानकारी को देखना, उसमें सुधार कराना या उसे हटवाना चाहते हैं, तो कृपया सीधे हमारे आधिकारिक व्हाट्सऐप नंबर (+91 9519500900) पर संदेश भेजें।",
        "किसी भी जानकारी तक पहुँच, सुधार या हटाने के अनुरोध पर कार्रवाई करने से पहले, अनधिकृत अनुरोधों से व्यक्तिगत जानकारी की सुरक्षा के लिए SGHHF व्हाट्सऐप के माध्यम से अनुरोध करने वाले व्यक्ति की पहचान का सत्यापन कर सकता है (उदाहरण के लिए, आपके पूर्व आवेदन या पूछताछ में दिए गए विवरण की पुष्टि करना)। सभी अनुरोधों की समीक्षा मानवीय रूप से की जाती है, और SGHHF किसी स्वतः या निश्चित उत्तर-समय का आश्वासन नहीं देता है।",
      ],
      actionLink: {
        type: "whatsapp",
        label: "Message SGHHF on WhatsApp (+91 9519500900)",
        labelHi: "व्हाट्सऐप पर SGHHF से संपर्क करें (+91 9519500900)",
        href: "https://wa.me/919519500900",
      },
    },
  ] as LegalSection[],
};

export const termsConditionsData = {
  code: "GOVERNANCE // TERMS & CONDITIONS",
  codeHi: "प्रशासन // नियम एवं शर्तें",
  title: "Terms & Conditions",
  titleHi: "नियम एवं शर्तें",
  subtitle:
    "Clear terms governing use of the Shree Ganga Helping Hands Foundation (SGHHF) website, forms, original media, and disclosures.",
  subtitleHi:
    "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन (SGHHF) की वेबसाइट, फ़ॉर्म, मूल सामग्री और संबंधित जानकारियों के उपयोग से जुड़े स्पष्ट नियम एवं शर्तें।",
  intro:
    "Welcome to the website of Shree Ganga Helping Hands Foundation (SGHHF). By browsing this website or submitting an enquiry, application, or proposal, you agree to the straightforward terms outlined below.",
  introHi:
    "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन (SGHHF) की वेबसाइट पर आपका स्वागत है। इस वेबसाइट का उपयोग करने अथवा कोई आवेदन, प्रस्ताव या संदेश भेजने पर नीचे दिए गए सरल नियम एवं शर्तें लागू होती हैं।",
  sections: [
    {
      number: "01",
      heading: "Acceptance & Responsible Use",
      headingHi: "स्वीकृति एवं जिम्मेदार उपयोग",
      paragraphs: [
        "By accessing and using this website, you agree to use it lawfully, respectfully, and in good faith. You must not misuse website forms, attempt automated or spam submissions, misrepresent your identity or institutional affiliation, or interfere with the normal operation and availability of the site.",
      ],
      paragraphsHi: [
        "इस वेबसाइट तक पहुँचने और इसका उपयोग करने का अर्थ है कि आप इसका उपयोग वैध, सम्मानजनक और सद्भावनापूर्ण तरीके से करेंगे। वेबसाइट के फ़ॉर्म का दुरुपयोग करना, स्पैम या स्वचालित संदेश भेजना, गलत पहचान या संस्थागत संबद्धता बताना, अथवा वेबसाइट के सामान्य संचालन में बाधा डालना वर्जित है।",
      ],
    },
    {
      number: "02",
      heading: "Accuracy of Information Submitted Through Forms",
      headingHi: "फ़ॉर्म में दी गई जानकारी की सत्यता",
      paragraphs: [
        "When completing volunteer application, partnership enquiry, or contact forms, you agree to submit truthful, accurate, and up-to-date details. How we collect and handle submitted personal information is described in our Privacy Policy.",
      ],
      paragraphsHi: [
        "स्वयंसेवक आवेदन, साझेदारी प्रस्ताव या संपर्क फ़ॉर्म भरते समय आप सत्य, सटीक और अद्यतन जानकारी प्रदान करने के लिए सहमत होते हैं। प्रस्तुत व्यक्तिगत जानकारी को कैसे सहेजा और उपयोग किया जाता है, इसका विवरण हमारी गोपनीयता नीति में दिया गया है।",
      ],
      actionLink: {
        type: "privacy",
        label: "Read our Privacy Policy",
        labelHi: "हमारी गोपनीयता नीति पढ़ें",
        href: "/privacy-policy",
      },
    },
    {
      number: "03",
      heading: "Volunteer Applications",
      headingHi: "स्वयंसेवक आवेदन",
      paragraphs: [
        "Submitting a volunteer application expresses your willingness to contribute time or skills to SGHHF initiatives. Submission of an application does not guarantee selection, onboarding, or placement in any role or activity. Participation depends on community requirements, availability, and mutual suitability.",
      ],
      paragraphsHi: [
        "स्वयंसेवक आवेदन जमा करना SGHHF की पहलों में समय या कौशल का योगदान देने की आपकी रुचि को दर्शाता है। आवेदन जमा करने मात्र से किसी भूमिका या गतिविधि में चयन, नियुक्ति या सहभागिता की गारंटी नहीं मिलती है। सहभागिता सामुदायिक आवश्यकता, उपलब्धता और आपसी उपयुक्तता पर निर्भर करती है।",
      ],
    },
    {
      number: "04",
      heading: "Partnerships & Collaborations",
      headingHi: "साझेदारी एवं सहयोग",
      paragraphs: [
        "Partnership enquiries submitted by schools, colleges, NGOs, companies, community collectives, or individuals are exploratory proposals. Any collaboration, event, or joint community initiative with SGHHF is subject to review and mutual written or documented agreement.",
      ],
      paragraphsHi: [
        "विद्यालयों, महाविद्यालयों, गैर-सरकारी संगठनों, कंपनियों, सामुदायिक समूहों या व्यक्तियों द्वारा भेजे गए साझेदारी अनुरोध प्रारंभिक प्रस्ताव हैं। SGHHF के साथ कोई भी सहयोग, कार्यक्रम या संयुक्त सामुदायिक पहल समीक्षा और दोनों पक्षों की आपसी सहमति के अधीन होगी।",
      ],
    },
    {
      number: "05",
      heading: "Ownership & Permitted Use of Content",
      headingHi: "सामग्री का स्वामित्व एवं अनुमत उपयोग",
      paragraphs: [
        "All original text, documentary photographs, videos, graphics, logos, and branding featured on this website belong to Shree Ganga Helping Hands Foundation unless otherwise noted.",
        "You may read, view, and share links to these pages for personal, educational, and non-commercial awareness. You may not copy, alter, commercially exploit, or republish SGHHF branding, volunteer portraits, or beneficiary photographs in a misleading context without prior consent from the foundation.",
      ],
      paragraphsHi: [
        "इस वेबसाइट पर प्रकाशित समस्त मूल पाठ, दस्तावेज़ी फ़ोटो, वीडियो, ग्राफ़िक्स, लोगो और ब्रांडिंग (जब तक अन्यथा उल्लेख न हो) श्री गंगा हेल्पिंग हैंड्स फाउंडेशन की संपत्ति हैं।",
        "आप व्यक्तिगत, शैक्षणिक और गैर-व्यावसायिक जागरूकता के लिए इन पृष्ठों को देख, पढ़ और इनके लिंक साझा कर सकते हैं। फाउंडेशन की पूर्व अनुमति के बिना SGHHF के लोगो, स्वयंसेवकों की तस्वीरों या लाभार्थियों से जुड़ी सामग्री की नकल करना, उसमें बदलाव करना, उसका व्यावसायिक उपयोग करना या भ्रामक संदर्भ में पुनः प्रकाशित करना अनुमत नहीं है।",
      ],
    },
    {
      number: "06",
      heading: "External Links & Third-Party Platforms",
      headingHi: "बाहरी लिंक एवं तृतीय-पक्ष प्लेटफ़ॉर्म",
      paragraphs: [
        "This website includes links and embedded content pointing to external platforms—such as YouTube, Instagram, Facebook, and WhatsApp. Those external services are operated independently and are governed by their own terms of use and privacy policies. SGHHF is not responsible for the practices or availability of third-party websites.",
      ],
      paragraphsHi: [
        "इस वेबसाइट में YouTube, Instagram, Facebook और WhatsApp जैसे बाहरी प्लेटफ़ॉर्म के लिंक और एम्बेड शामिल हैं। ये बाहरी सेवाएँ स्वतंत्र रूप से संचालित होती हैं और इनके अपने नियम एवं शर्तें तथा गोपनीयता नीतियाँ लागू होती हैं। तृतीय-पक्ष वेबसाइटों की कार्यप्रणाली या उपलब्धता के लिए SGHHF उत्तरदायी नहीं है।",
      ],
    },
    {
      number: "07",
      heading: "Donations, Receipts & Transparency",
      headingHi: "दान, रसीद एवं पारदर्शिता",
      paragraphs: [
        "Verified bank-transfer details and related disclosures are set out on the separate Donations & Transparency page, and all contributions are subject to the disclosures stated there.",
        "Please note that Shree Ganga Helping Hands Foundation does not currently issue donation receipts. Nothing on this website constitutes a promise of donation receipts, automatic acknowledgements, or tax exemption/deduction benefits.",
      ],
      paragraphsHi: [
        "सत्यापित बैंक-ट्रांसफ़र विवरण और संबंधित जानकारियाँ हमारे अलग 'दान एवं पारदर्शिता' पृष्ठ पर दी गई हैं, तथा कोई भी योगदान उसी पृष्ठ पर वर्णित शर्तों के अधीन होता है।",
        "कृपया ध्यान दें कि श्री गंगा हेल्पिंग हैंड्स फाउंडेशन वर्तमान में दान रसीद जारी नहीं करता है। इस वेबसाइट पर लिखी किसी भी बात को दान रसीद, स्वतः पावती या कर छूट/लाभ के आश्वासन के रूप में नहीं माना जाना चाहिए।",
      ],
      actionLink: {
        type: "donate",
        label: "View Donations & Transparency",
        labelHi: "दान एवं पारदर्शिता पृष्ठ देखें",
        href: "/donate",
      },
    },
    {
      number: "08",
      heading: "General Information & Updates",
      headingHi: "सामान्य जानकारी एवं अद्यतन",
      paragraphs: [
        "Content on this website is provided for general informational purposes to share SGHHF's identity, community work, and avenues for participation. We may update, correct, or modify website content and these Terms & Conditions as the organisation's activities and documentation evolve.",
      ],
      paragraphsHi: [
        "इस वेबसाइट की सामग्री SGHHF की पहचान, सामुदायिक कार्यों और सहभागिता के अवसरों के बारे में सामान्य जानकारी प्रदान करने के उद्देश्य से दी गई है। संस्था की गतिविधियों और दस्तावेज़ीकरण के विकास के साथ हम वेबसाइट की सामग्री तथा इन नियमों एवं शर्तों को समय-समय पर संशोधित या अद्यतन कर सकते हैं।",
      ],
    },
  ] as LegalSection[],
};

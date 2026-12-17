export interface PressClipping {
  id: string;
  code: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  /** Populate strictly from the original newspaper cutting when present. */
  publication?: string;
  headline?: string;
  date?: string;
}

/**
 * Authentic newspaper cuttings covering SGHHF's activities.
 * Original headlines, orientation, and article text preserved verbatim.
 */
export const pressClippingsData: PressClipping[] = [
  {
    id: "press-01",
    code: "PRESS-01",
    imageSrc: "/images/news-clipping-01.jpg",
    imageAlt:
      "Hindi newspaper clipping titled श्री गंगा हेल्पिंग हैंड्स फाउंडेशन ने गरीब बच्चों को समझाया शिक्षा का महत्व",
    width: 795,
    height: 765,
    headline:
      "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन ने गरीब बच्चों को समझाया शिक्षा का महत्व",
  },
  {
    id: "press-02",
    code: "PRESS-02",
    imageSrc: "/images/news-clipping-02.jpg",
    imageAlt:
      "Hindi newspaper clipping titled श्री गंगा हेल्पिंग हैंड्स फाउंडेशन ने असहायों को भेंट किए गर्म वस्त्र",
    width: 1038,
    height: 1383,
    headline:
      "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन ने असहायों को भेंट किए गर्म वस्त्र",
  },
  {
    id: "press-03",
    code: "PRESS-03",
    imageSrc: "/images/news-clipping-03.jpg",
    imageAlt:
      "Hindi newspaper clipping titled श्री गंगा हेल्पिंग हैंड्स फाउंडेशन ने जरूरतमंद लोगों की सहायता के लिए बढ़ाए अपने हाथ",
    width: 1059,
    height: 1374,
    headline:
      "श्री गंगा हेल्पिंग हैंड्स फाउंडेशन ने जरूरतमंद लोगों की सहायता के लिए बढ़ाए अपने हाथ",
  },
];

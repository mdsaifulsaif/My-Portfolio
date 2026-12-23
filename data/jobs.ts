export type Job = {
  role: string;
  company: string;
  url: string;
  logo: string;
  /** For logos that already have their own background. */
  wide?: boolean;
  text: string;
  dates?: string;
};

/** Newest first. Add `dates` to show a period on the card. */
export const jobs: Job[] = [
  {
    role: "Full stack web developer",
    company: "AdsFixter",
    url: "https://adsfixter.com/",
    logo: "/logos/adsfixter.svg",
    text: "Worked across screens, APIs and databases.",
    dates: "Feb to Nov 2026",
  },
  {
    role: "Frontend developer",
    company: "Bseba Software",
    url: "https://bseba.com/",
    logo: "/logos/bseba.png",
    text: "Cloud ERP for stock, sales and accounting.",
  },
  {
    role: "Junior executive",
    company: "e-Learning & Earning Ltd.",
    url: "https://e-laeltd.com/",
    logo: "/logos/e-learning-earning.png",
    text: "IT training institute with branches across Bangladesh.",
  },
  {
    role: "Marketing specialist",
    company: "Click The Photo",
    url: "https://clickthephoto.com/",
    logo: "/logos/click-the-photo.png",
    wide: true,
    text: "Photo editing and 3D rendering company in Dhaka.",
  },
];

export type ProjectKind = "Online store" | "Business app" | "Community" | "Website";

export type Project = {
  name: string;
  kind: ProjectKind;
  /** Background colour of the card picture. */
  color: string;
  text: string;
  url?: string;
  /** "screen" fills the card, "logo" sits in a white box. Leave out to show the name. */
  picture?: { type: "screen" | "logo"; src: string };
  /** Shown when there is no link, for example "In progress". */
  note?: string;
};

/** Every project on the /projects page. Add an object to add a card. */
export const projects: Project[] = [
  {
    name: "Sitebari",
    kind: "Online store",
    color: "#c2491f",
    text: "Store builder for sellers in Bangladesh, with stock, orders, payments and courier sync.",
    url: "https://sitebari.com/",
    picture: { type: "screen", src: "/images/sitebari.webp" },
  },
  {
    name: "MetaBari",
    kind: "Business app",
    color: "#1d4c9f",
    text: "Back office for ad agencies: Meta and TikTok ad accounts, wallets and approvals.",
    url: "https://metabari.com/",
    picture: { type: "screen", src: "/images/metabari.webp" },
  },
  {
    name: "SyncBari",
    kind: "Business app",
    color: "#0b6b66",
    text: "Agency management with a shared inbox, leads, projects and invoices.",
    url: "https://syncbari.com/",
    picture: { type: "screen", src: "/images/syncbari.webp" },
  },
  {
    name: "Mailbari",
    kind: "Business app",
    color: "#2d3550",
    text: "Business email on your own domain, built on mailcow.",
    url: "https://mailbari.com/",
    picture: { type: "screen", src: "/images/mailbari.webp" },
  },
  {
    name: "StockGhor",
    kind: "Business app",
    color: "#0f6e62",
    text: "ERP for mobile and electronics shops: barcode POS, IMEI and warranty, EMI and reports.",
    url: "https://stokghor-website.vercel.app/",
    picture: { type: "screen", src: "/images/stokghor.webp" },
  },
  {
    name: "MojutMart",
    kind: "Online store",
    color: "#1f4a37",
    text: "Online grocery store with fresh food, combo packs and home delivery across Barisal.",
    url: "https://sobjihaat-frontend-tau.vercel.app/",
    picture: { type: "screen", src: "/images/sobjihaat.webp" },
  },
  {
    name: "SmartCSE",
    kind: "Business app",
    color: "#0b5596",
    text: "Academic platform for a university CSE department: class schedules, attendance, resources and grades.",
    url: "https://smart-cse-seven.vercel.app/",
    picture: { type: "screen", src: "/images/smartcse.webp" },
  },
  {
    name: "DevSphere",
    kind: "Community",
    color: "#5a3fae",
    text: "Developer forum with role-based dashboards and paid membership through Stripe.",
    picture: { type: "screen", src: "/images/devsphere.webp" },
  },
  {
    name: "AdsFixter",
    kind: "Website",
    color: "#f74608",
    text: "Company website of the agency where I worked in 2026.",
    url: "https://adsfixter.com/",
    picture: { type: "screen", src: "/images/adsfixter.webp" },
  },
  {
    name: "Tech Zayan Inc",
    kind: "Website",
    color: "#46536b",
    text: "Website of a technology company that builds apps, brands and marketing.",
    url: "https://techzayan.com/",
    picture: { type: "screen", src: "/images/techzayan.webp" },
  },
  {
    name: "Bseba ERP",
    kind: "Business app",
    color: "#a3161c",
    text: "ERP for stock, sales and POS, invoices, warranty and accounting.",
    url: "https://erp.bseba.com/",
    picture: { type: "screen", src: "/images/bseba.webp" },
  },
  {
    name: "My Shop",
    kind: "Online store",
    color: "#2a69b0",
    text: "My own store, with products that vary by weight, colour and size.",
    note: "In progress",
  },
];

export type FeaturedProject = {
  name: string;
  color: string;
  text: string;
  points: { title: string; text: string }[];
  url: string;
  image: string;
  alt: string;
  /** The enlarged detail: background position, zoom, aspect ratio and width. */
  detail: { position: string; size: string; ratio: string; width: string };
};

/** The large cards on the home page. */
export const featured: FeaturedProject[] = [
  {
    name: "Sitebari",
    color: "#c2491f",
    text: "Lets a seller in Bangladesh open an online store and run it from one dashboard.",
    points: [
      { title: "Sell", text: "Store builder, landing pages and custom domains" },
      { title: "Get paid", text: "bKash, Nagad, SSLCommerz and Stripe" },
      { title: "Deliver", text: "Pathao, Steadfast and RedX, with status sync" },
    ],
    url: "https://sitebari.com/",
    image: "/images/sitebari.webp",
    alt: "Sitebari illustration: Sales dashboard with orders and payments",
    detail: {
      position: "97% 47.4%",
      size: "301.5% auto",
      ratio: "398/228",
      width: "46%",
    },
  },
  {
    name: "MetaBari",
    color: "#1d4c9f",
    text: "Gives an ad agency one back office for every client’s Meta and TikTok ads.",
    points: [
      { title: "Track", text: "Spend and health of each ad account" },
      { title: "Fund", text: "Client wallets, top-ups and approvals" },
      { title: "Control", text: "Team roles and automatic alerts" },
    ],
    url: "https://metabari.com/",
    image: "/images/metabari.webp",
    alt: "MetaBari illustration: Ad accounts with spend and wallet balances",
    detail: {
      position: "98.4% 91.5%",
      size: "255.3% auto",
      ratio: "470/170",
      width: "46%",
    },
  },
  {
    name: "SyncBari",
    color: "#0b6b66",
    text: "Runs an agency from the first message to the final invoice.",
    points: [
      { title: "Talk", text: "WhatsApp, Messenger, Instagram and email in one inbox" },
      { title: "Deliver", text: "Projects, tasks and files beside the client" },
      { title: "Bill", text: "Invoices, payments and dues" },
    ],
    url: "https://syncbari.com/",
    image: "/images/syncbari.webp",
    alt: "SyncBari illustration: Shared inbox with a client conversation",
    detail: {
      position: "99.9% 12.8%",
      size: "483.9% auto",
      ratio: "248/400",
      width: "34%",
    },
  },
  {
    name: "Mailbari",
    color: "#2d3550",
    text: "Gives a small company professional email on its own domain, built on mailcow.",
    points: [
      { title: "Set up", text: "Guided DNS steps for a custom domain" },
      { title: "Protect", text: "Spam filtering, two-step login and daily backups" },
      { title: "Work", text: "Webmail from any device" },
    ],
    url: "https://mailbari.com/",
    image: "/images/mailbari.webp",
    alt: "Mailbari illustration: Webmail inbox with an open email",
    detail: {
      position: "97.7% 69.3%",
      size: "203.4% auto",
      ratio: "590/160",
      width: "60%",
    },
  },
];

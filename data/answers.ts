export type Answer = {
  /** The first answer whose pattern matches the question is used. */
  match: RegExp;
  text: string;
  href: string;
  label: string;
};

export const greeting = "Hi! Ask me about Saiful’s projects, tools or services.";

export const suggestions = [
  "What can you build?",
  "How do you use AI?",
  "How do we start?",
  "Which tools do you use?",
];

export const answers: Answer[] = [
  {
    match: /\b(ai|cursor|claude|chatgpt|assistant|chatbot)\b/i,
    text: "I use Cursor and Claude AI every day, and I review and test every line. I can also add AI features to your app, such as an assistant that answers customers.",
    href: "/#stack",
    label: "See all my tools",
  },
  {
    match: /\b(price|cost|budget|rate|charge|how much)\b/i,
    text: "It depends on the pages and features. Send me a short note about the project and I will reply with a scope and a price.",
    href: "#contact",
    label: "Contact me",
  },
  {
    match: /\b(start|begin|hire|contact|email|process|how long|time|deadline)\b/i,
    text: "We start with a talk about what the site must do. Then I plan, build, test and launch it, and you see each part on the way.",
    href: "/#proc",
    label: "See the process",
  },
  {
    match: /\b(meta|facebook|whatsapp|instagram|messenger|ads?)\b/i,
    text: "I work with the Meta Marketing API and WhatsApp API, for ad accounts, spend and customer messages inside your own dashboard.",
    href: "/#services",
    label: "See my services",
  },
  {
    match: /\b(shop|store|ecommerce|e-commerce|sell|payment|stripe|bkash)\b/i,
    text: "I build online stores with sizes, stock, checkout and an admin area. Payments can use Stripe or bKash.",
    href: "/#services",
    label: "Try the store demo",
  },
  {
    match: /\b(tools?|stack|tech|react|next|node|mongo\w*|language|typescript)\b/i,
    text: "React, Next.js and TypeScript for the screens, Node and Express for the API, MongoDB for the data, and Docker on a Linux server.",
    href: "/#stack",
    label: "See all my tools",
  },
  {
    match:
      /\b(projects?|portfolio|examples?|work(ed)? on|built|sitebari|metabari|syncbari|mailbari)\b/i,
    text: "My main projects are Sitebari, MetaBari, SyncBari and Mailbari. DevSphere and more are on the projects page.",
    href: "/projects",
    label: "See all projects",
  },
  {
    match: /\b(experience|jobs?|company|companies|adsfixter|bseba|resume|cv)\b/i,
    text: "I was a full stack developer at AdsFixter in 2026 and a frontend developer at Bseba Software before that. Now I freelance.",
    href: "/#experience",
    label: "See my experience",
  },
  {
    match: /\b(build|make|services?|website|app|dashboard|help|do)\b/i,
    text: "I build full stack web apps, online stores, dashboards, Meta API integrations and AI features, and I put them online for you.",
    href: "/#services",
    label: "See my services",
  },
];

export const fallback: Omit<Answer, "match"> = {
  text: "I do not have an answer for that here. Send me a message and I will reply myself.",
  href: "#contact",
  label: "Contact me",
};

export type Tool = {
  name: string;
  /** File name in public/icons. Without it a simple line icon is used. */
  icon?: string;
};

export type Goal = { name: string; text: string; tools: string[] };

export const leftTools: Tool[] = [
  {
    name: "React",
    icon: "react",
  },
  {
    name: "Next.js",
    icon: "nextjs",
  },
  {
    name: "TypeScript",
    icon: "typescript",
  },
  {
    name: "React Query",
    icon: "react-query",
  },
  {
    name: "JWT login",
    icon: "jwt",
  },
  {
    name: "Google sign-in",
    icon: "google",
  },
  {
    name: "Stripe",
    icon: "stripe",
  },
  {
    name: "bKash",
  },
  {
    name: "WhatsApp API",
    icon: "whatsapp",
  },
  {
    name: "Cursor",
    icon: "cursor",
  },
];

export const rightTools: Tool[] = [
  {
    name: "Node",
    icon: "node",
  },
  {
    name: "Express",
    icon: "express",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
  },
  {
    name: "Mongoose",
    icon: "mongoose",
  },
  {
    name: "Meta Marketing API",
    icon: "meta",
  },
  {
    name: "Docker",
    icon: "docker",
  },
  {
    name: "Linux VPS",
    icon: "linux",
  },
  {
    name: "mailcow",
  },
  {
    name: "DNS and SSL",
  },
  {
    name: "Claude AI",
    icon: "claude",
  },
];

export const goals: Goal[] = [
  {
    name: "AI assistant",
    text: "Answers customers from your own content, and passes hard questions to a person.",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "JWT login",
      "Node",
      "Express",
      "MongoDB",
      "WhatsApp API",
      "Docker",
      "Cursor",
      "Claude AI",
    ],
  },
  {
    name: "Online store",
    text: "Customers browse, pay and follow their order. You manage stock and sales.",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "React Query",
      "Stripe",
      "bKash",
      "Node",
      "Express",
      "MongoDB",
      "Mongoose",
      "Docker",
      "Linux VPS",
      "DNS and SSL",
      "Cursor",
      "Claude AI",
    ],
  },
  {
    name: "Admin dashboard",
    text: "Your team signs in and each person sees only what their role allows.",
    tools: [
      "React",
      "TypeScript",
      "React Query",
      "JWT login",
      "Google sign-in",
      "Node",
      "Express",
      "MongoDB",
      "Mongoose",
      "Cursor",
      "Claude AI",
    ],
  },
  {
    name: "Meta ads tool",
    text: "Ad spend, client accounts and WhatsApp messages come together in one place.",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "JWT login",
      "Node",
      "Express",
      "MongoDB",
      "Meta Marketing API",
      "WhatsApp API",
      "Cursor",
      "Claude AI",
    ],
  },
  {
    name: "Business email",
    text: "Mailboxes on your own domain, on a server that you control.",
    tools: [
      "React",
      "TypeScript",
      "JWT login",
      "Node",
      "Docker",
      "Linux VPS",
      "mailcow",
      "DNS and SSL",
      "Cursor",
      "Claude AI",
    ],
  },
];

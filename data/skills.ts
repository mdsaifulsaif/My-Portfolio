export type SkillGroup = { name: string; skills: string[]; text: string };

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "React Query"],
    text: "Screens that load fast and work on every phone.",
  },
  {
    name: "Backend",
    skills: ["Node", "Express", "REST APIs"],
    text: "The rules, checks and jobs behind each button.",
  },
  {
    name: "Database",
    skills: ["MongoDB", "Mongoose"],
    text: "Data shaped around how the app reads it.",
  },
  {
    name: "Meta APIs",
    skills: ["Marketing API", "WhatsApp", "Messenger", "Instagram"],
    text: "Ad accounts, spend and customer messages inside your own app.",
  },
  {
    name: "Cloud and servers",
    skills: ["Linux VPS", "Docker", "Nginx", "DNS and SSL"],
    text: "Deployment, domains and mail servers, set up and documented.",
  },
  {
    name: "Login and payments",
    skills: ["JWT", "Google sign-in", "Stripe", "bKash"],
    text: "Accounts, roles and checkout.",
  },
];

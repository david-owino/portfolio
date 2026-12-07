import type { Profile, SiteConfig } from "./types";

export const profile: Profile = {
  name: "David Owino",
  title: "Software Developer | Full-Stack & AI-Powered Products",

  hero: {
    headline: "I build software that turns ideas into useful products.",
    highlight: "useful products.",
    summary:
      "I'm David, a full-stack developer in Nairobi. I led web development at DigitalQatalyst, and I built and shipped Kadi, a real-time multiplayer card game backed by 383 automated tests. I'm looking for a remote full-stack role.",
  },

  about: {
    intro:
      "I started building for the web in 2020 as an apprentice at Dricksoft Enterprise, spent four years in IT support at Inburst Corporate, and most recently led web development at DigitalQatalyst. I studied Computer Science at the Technical University of Mombasa. I use AI coding tools every day, with guardrails: the spec is written first, tests pass before anything merges, and the logic that must be correct lives in tested code, not generated UI.",
  },

  focus: ["Full-stack web", "Real-time apps", "AI-powered products"],

  process: [
    { name: "Requirements", detail: "User needs, rules and edge cases, written down first." },
    { name: "Architecture", detail: "Data model, boundaries and the stack that fits." },
    { name: "Implementation", detail: "Typed, tested and delivered in small steps." },
    { name: "Delivery", detail: "Deployed, reviewed and improved." },
  ],

  approach: [
    {
      title: "Specify before building",
      body: "I write down rules and requirements before writing code, and change the spec before changing the implementation.",
    },
    {
      title: "Keep the core independent",
      body: "Business logic lives apart from the UI and the network, so it can be tested on its own and stays easy to change.",
    },
    {
      title: "Ship in small, tested steps",
      body: "I work in small, reviewable chunks, and tests pass before the next one starts.",
    },
    {
      title: "Treat security as a feature",
      body: "Rate limiting, input validation, CSRF review and secret handling are part of the work from the start, not an afterthought.",
    },
  ],

  education: [
    {
      institution: "Technical University of Mombasa",
      qualification: "Computer Science",
      start: 2020,
      end: 2024,
    },
  ],

  email: "hello@davecreates.ink",
  whatsapp: "+254750549815",
  location: "Nairobi, Kenya · EAT (UTC+3)",
  // Only state availability you have confirmed, e.g. "Open to remote roles and freelance projects".
  availability: "Open to remote full-stack roles",
  cv: null, // e.g. "/cv/david-owino-cv.pdf" once the PDF is in /public/cv/
  photo: null, // e.g. { src: "/images/profile/david.jpg", alt: "David Owino" }
  github: "https://github.com/david-owino",
  linkedin: "https://linkedin.com/in/david-owino-640332441/",
};

export const site: SiteConfig = {
  title: "David Owino: Software Developer",
  description:
    "David Owino is a software developer who builds full-stack web applications, Kenya-first fintech products and practical AI features, from requirements through to delivery.",
  locale: "en",
  keywords: [
    "David Owino",
    "software developer",
    "full-stack developer",
    "React developer",
    "TypeScript",
    "Next.js",
    "Supabase",
    "Kenya",
    "remote developer",
    "applied AI",
  ],
};

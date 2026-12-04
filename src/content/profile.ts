import { pending, type Profile, type SiteConfig } from "./types";

export const profile: Profile = {
  name: "David Owino",
  title: "Software Developer | AI Product Builder",

  hero: {
    headline: "I build software that turns ideas into useful products.",
    highlight: "useful products.",
    summary:
      "I'm David😎, a software developer interested in building practical digital products and exploring how applied AI can make them better.",
  },

  about: {
    intro:
      "I'm a software developer who enjoys the whole path from an early idea to working software: understanding the problem, shaping the requirements, choosing the architecture and building it.",
    chapters: [
      {
        period: "2020–2024",
        title: "Foundations",
        body: "I majored in Computer Science at the Technical University of Mombasa. Alongside my studies I started building for the web as a junior developer apprentice at Dricksoft Enterprise, and moved into IT and technical support at Inburst Corporate, where I worked from 2021 to 2025.",
      },
      {
        period: "2025–2026",
        title: "Engineering and leadership",
        body: "As Development Lead at DigitalQatalyst, I built web applications with React, Vite, TypeScript, Supabase and PostgreSQL, implemented authentication with Better Auth and MSAL, and integrated Microsoft platforms including Power Pages and Dataverse, while coordinating technical work across features.",
      },
      {
        period: "Ongoing",
        title: "Products and applied AI",
        body: "I build my own products end to end. Jipange is a Kenya-first personal finance app, and Kadi is a multiplayer version of the Kenyan card game. Both began as written requirements before any code. I use AI tools in my own workflow and am exploring where AI can make products more useful.",
      },
    ],
    // Not written on your behalf. Replace with 2–3 sentences in your own words, or set to "" and remove.
    reflection: pending("In your own words: what IT support taught you about building software (2–3 sentences)"),
    closing:
      "I enjoy the process of turning complex problems into practical solutions, learning new technologies and building products that solve real problems.",
  },

  focus: ["Full-stack web", "Fintech", "Applied AI"],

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
      qualification: "Major in Computer Science",
      start: 2020,
      end: 2024,
    },
  ],

  email: "hello@davecreates.ink",
  whatsapp: "+254750549815",
  location: pending("Nairobi, Kenya, working across all problem existing time zones ⚡⚡"),
  // Only state availability you have confirmed, e.g. "Open to remote roles and freelance projects".
  availability: pending("Open to remote roles and freelance projects"),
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

import { pending, type Role } from "./types";

/**
 * Most recent first. Dates are exactly as supplied. Overlaps are real and shown as such.
 * Only list responsibilities you can talk through in an interview: no invented metrics,
 * team sizes, outcomes or confidential employer details.
 */
export const experience: Role[] = [
  {
    company: "DigitalQatalyst",
    title: "Development Lead",
    start: { year: 2025, month: 1 },
    end: { year: 2026, month: 9 },
    summary:
      "Led development of web applications, taking features from requirements through to working implementation.",
    highlights: [
      "Built web applications with React, Vite and TypeScript.",
      "Worked with Supabase and PostgreSQL for data, authentication and backend services.",
      "Implemented authentication integrations, including Better Auth and MSAL.",
      "Integrated applications with the Microsoft ecosystem, including Power Pages and Dataverse.",
      "Implemented application features and coordinated technical work, solving problems as they came up.",
    ],
    // "Power Pages" is my reading of "Pow Pages" in the spec. Correct it if that's wrong.
    tech: ["React", "Vite", "TypeScript", "Supabase", "PostgreSQL", "Better Auth", "MSAL", "Power Pages", "Dataverse"],
  },
  {
    company: "Inburst Corporate",
    title: "IT / Technical Support",
    start: { year: 2021 },
    end: { year: 2025 },
    summary: "Provided technical support and helped keep day-to-day IT operations running.",
    highlights: [
      "Troubleshot IT issues and worked them through to resolution.",
      "Provided technical support to staff.",
      "Assisted with the systems the business relied on.",
      "Solved operational problems as they came up.",
      pending("Optional: one or two specific systems or tools you supported"),
    ],
  },
  {
    company: "Dricksoft Enterprise",
    title: "Junior Web Developer Apprentice",
    start: { year: 2020 },
    end: { year: 2022 },
    summary: "Early, practical web development experience in a working environment.",
    highlights: [
      "Gained hands-on experience building for the web.",
      "Got practical exposure to how software is developed and delivered.",
      "Learned new technologies and applied them in real work.",
      pending("Optional: the kinds of sites or features you worked on, and the tools you used"),
    ],
  },
];

import { pending, type Role } from "./types";

/**
 * Most recent first. Dates are exactly as supplied. Overlaps are real and shown as such.
 * Only list responsibilities you can talk through in an interview: no invented metrics,
 * team sizes, outcomes or confidential employer details.
 */
export const experience: Role[] = [
  {
    company: "DigitalQatalyst",
    title: "Technical Development Lead",
    start: { year: 2025, month: 1 },
    end: { year: 2026, month: 9 },
    // Supplied by David (Dec 2026). No metrics, team size or sole ownership: none are documented.
    summary:
      "Worked across multiple business application initiatives, combining hands-on software engineering with technical coordination and enterprise integrations.",
    highlights: [
      "Led technical implementation across React, TypeScript, Vite and backend-integrated applications.",
      "Developed and integrated application functionality involving MSAL, Azure External ID, Power Pages and Dataverse.",
      "Contributed to administrative and customer-facing workflows, including Working Sessions Calendar functionality and synchronization.",
      "Supported technical planning, troubleshooting, code quality, testing and deployment across application development initiatives.",
    ],
    tech: ["React", "TypeScript", "Vite", "Supabase", "Neon", "MSAL", "Azure External ID", "Power Pages", "Dataverse"],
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

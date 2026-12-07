import type { SkillGroup } from "./types";

/**
 * Skills from the portfolio spec, grouped by layer.
 *
 * No self-ratings. `evidence` lists where a skill was actually used, and only
 * verified uses are listed (from experience data or David's repositories).
 * A skill with no evidence is listed plainly and makes no claim about depth.
 *
 * kinds: work (professional role) · project (David's own projects) · learning
 */
export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "TypeScript", evidence: [{ where: "DigitalQatalyst", kind: "work" }, { where: "Kadi", kind: "project" }, { where: "4U2 Inc", kind: "project" }] },
      { name: "React", evidence: [{ where: "DigitalQatalyst", kind: "work" }, { where: "4U2 Inc", kind: "project" }] },
      { name: "Next.js", evidence: [{ where: "4U2 Inc", kind: "project" }, { where: "Kadi", kind: "project" }] },
      { name: "Vite", evidence: [{ where: "DigitalQatalyst", kind: "work" }] },
      { name: "HTML", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "CSS", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "JavaScript", evidence: [{ where: "Self-study", kind: "learning" }] },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "Authentication integrations", evidence: [{ where: "DigitalQatalyst", kind: "work" }, { where: "4U2 Inc", kind: "project" }] },
      { name: "Microsoft identity (MSAL, Azure External ID)", evidence: [{ where: "DigitalQatalyst", kind: "work" }] },
      { name: "Power Pages and Dataverse", evidence: [{ where: "DigitalQatalyst", kind: "work" }] },
      { name: "Node.js", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "Socket.IO", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "REST APIs", evidence: [{ where: "4U2 Inc", kind: "project" }] },
      { name: "Backend application development", evidence: [{ where: "4U2 Inc", kind: "project" }, { where: "Kadi", kind: "project" }] },
      { name: "Express", evidence: [{ where: "Self-study", kind: "learning" }] },
    ],
  },
  {
    title: "Data & Infrastructure",
    skills: [
      { name: "PostgreSQL", evidence: [{ where: "DigitalQatalyst", kind: "work" }, { where: "4U2 Inc", kind: "project" }] },
      { name: "Supabase", evidence: [{ where: "DigitalQatalyst", kind: "work" }, { where: "Jipange", kind: "project" }] },
      { name: "Neon", evidence: [{ where: "DigitalQatalyst", kind: "work" }] },
      { name: "SQLite", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "Redis", evidence: [{ where: "4U2 Inc", kind: "project" }] },
      { name: "Vercel", evidence: [{ where: "4U2 Inc", kind: "project" }] },
      { name: "Netlify", evidence: [{ where: "4U2 Inc", kind: "project" }] },
      { name: "Fly.io", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "MongoDB", evidence: [{ where: "Self-study", kind: "learning" }] },
      { name: "Docker", evidence: [{ where: "Self-study", kind: "learning" }] },
    ],
  },
  {
    title: "Other",
    skills: [
      { name: "Product development", evidence: [{ where: "Jipange", kind: "project" }, { where: "Kadi", kind: "project" }] },
      { name: "Automated testing (Vitest, Playwright)", evidence: [{ where: "Kadi", kind: "project" }] },
      { name: "AI-assisted development", evidence: [{ where: "Kadi", kind: "project" }, { where: "Jipange", kind: "project" }] },
      { name: "Flutter", evidence: [{ where: "Jipange", kind: "project" }] },
      { name: "Dart", evidence: [{ where: "Jipange", kind: "project" }] },
      { name: "Python", evidence: [{ where: "Self-study", kind: "learning" }] },
      { name: "Technical research" },
    ],
  },
];

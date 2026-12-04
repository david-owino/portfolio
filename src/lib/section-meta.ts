import { aiExamples, experience, profile, projects, type AIMaturity } from "@/content";
import { maturityLabel } from "@/lib/labels";

/**
 * Short notes shown in each section's header rule. Every value is computed
 * from the content files, so they stay accurate when content changes.
 */

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const aboutMeta = () => {
  const e = profile.education[0];
  return e ? `${e.qualification} · ${e.end}` : undefined;
};

export const experienceMeta = () => {
  if (experience.length === 0) return undefined;
  const first = Math.min(...experience.map((r) => r.start.year));
  const current = experience.some((r) => r.end === null);
  const last = current ? "Present" : Math.max(...experience.map((r) => r.end!.year));
  return `${first}–${last} · ${plural(experience.length, "role")}`;
};

export const projectsMeta = () => {
  const building = projects.filter((p) => p.status === "in-development" || p.status === "private-development").length;
  return [plural(projects.length, "project"), building > 0 ? `${building} in development` : null].filter(Boolean).join(" · ");
};

export const aiMeta = () => {
  const order: AIMaturity[] = ["in-use", "experiment", "idea"];
  return order
    .map((m) => [m, aiExamples.filter((e) => e.maturity === m).length] as const)
    .filter(([, n]) => n > 0)
    .map(([m, n]) => `${n} ${maturityLabel[m].toLowerCase()}`)
    .join(" · ");
};

export const skillsMeta = () => "Evidence of use, not self-ratings";

export const contactMeta = () =>
  [profile.email ? "Email" : null, profile.whatsapp ? "WhatsApp" : null, "LinkedIn", "GitHub"].filter(Boolean).join(" · ");

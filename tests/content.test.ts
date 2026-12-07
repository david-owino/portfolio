import { describe, expect, it } from "vitest";
import { aiExamples, aiPrinciples, caseStudyProjects, experience, isPending, profile, projects, skills } from "@/content";

const isUrl = (s: string) => {
  try {
    return new URL(s).protocol === "https:";
  } catch {
    return false;
  }
};

describe("profile", () => {
  it("never describes the diploma as a degree", () => {
    for (const e of profile.education) expect(e.qualification).not.toMatch(/degree|bachelor|bsc|major/i);
    const about = [profile.about.intro, ...profile.about.chapters.map((c) => c.body)].join(" ");
    expect(about).not.toMatch(/\bdegree\b|\bmajor(ed)?\b/i);
  });

  it("has valid social links", () => {
    expect(isUrl(profile.github)).toBe(true);
    expect(isUrl(profile.linkedin)).toBe(true);
  });

  it("highlights words that actually appear at the end of the hero headline", () => {
    expect(profile.hero.headline.endsWith(profile.hero.highlight)).toBe(true);
  });

  it("points the CV and photo at files under /public, if set", () => {
    if (profile.cv) expect(profile.cv).toMatch(/^\/cv\/.+\.pdf$/);
    if (profile.photo) expect(profile.photo.src).toMatch(/^\/images\/profile\//);
  });

  it("keeps the hero process diagram to 3–5 named steps", () => {
    expect(profile.process.length).toBeGreaterThanOrEqual(3);
    expect(profile.process.length).toBeLessThanOrEqual(5);
    for (const step of profile.process) expect(step.name && step.detail).toBeTruthy();
  });

  it("has a valid email address or none at all", () => {
    if (profile.email !== null) expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});

describe("experience", () => {
  it("lists roles most recent first with ordered dates", () => {
    const key = (d: { year: number; month?: number }) => d.year * 12 + (d.month ?? 1);
    for (const r of experience) if (r.end) expect(key(r.end)).toBeGreaterThanOrEqual(key(r.start));
    const starts = experience.map((r) => key(r.start));
    expect(starts).toEqual([...starts].sort((a, b) => b - a));
  });

  it("uses valid months", () => {
    for (const r of experience)
      for (const d of [r.start, r.end])
        if (d?.month !== undefined) expect(d.month).toBeGreaterThanOrEqual(1), expect(d.month).toBeLessThanOrEqual(12);
  });
});

describe("projects", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("have unique order values", () => {
    const orders = projects.map((p) => p.order);
    expect(new Set(orders).size).toBe(orders.length);
  });

  it("only link to valid https URLs", () => {
    for (const p of projects) for (const url of Object.values(p.links)) expect(isUrl(url!)).toBe(true);
  });

  it("do not claim to be live without a live link", () => {
    for (const p of projects) if (p.status === "live") expect(p.links.live).toBeDefined();
  });

  it("do not mark features built on concept or experimental projects", () => {
    for (const p of projects)
      if (p.status === "concept" || p.status === "experimental")
        expect(p.features.every((f) => f.state !== "built")).toBe(true);
  });

  it("all have a category", () => {
    for (const p of projects) expect(p.category.trim().length).toBeGreaterThan(0);
  });

  it("only mark a case study complete when its core sections are written", () => {
    for (const p of projects.filter((p) => p.caseStudyState === "complete")) {
      const { overview, problem, solution, role, architecture, status } = p.caseStudy;
      for (const section of [overview, problem, solution, role, architecture, status]) expect(isPending(section)).toBe(false);
    }
  });

  it("give a case study page only to featured projects", () => {
    for (const p of projects) if (p.listing === "building") expect(p.caseStudyState).toBe("none");
  });

  it("generate case study pages only for projects that have one", () => {
    const slugs = caseStudyProjects().map((p) => p.slug);
    for (const p of projects) expect(slugs.includes(p.slug)).toBe(p.caseStudyState !== "none");
  });

  it("keep screenshots under /images/projects/<slug>/", () => {
    for (const p of projects) for (const m of p.caseStudy.media) expect(m.src.startsWith(`/images/projects/${p.slug}/`)).toBe(true);
  });

  it("have alt text for every screenshot", () => {
    for (const p of projects) for (const m of p.caseStudy.media) expect(m.alt.trim().length).toBeGreaterThan(5);
  });
});

describe("skills", () => {
  it("have no duplicates", () => {
    const names = skills.flatMap((g) => g.skills.map((s) => s.name.toLowerCase()));
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("case study structure", () => {
  it("only shows architecture diagrams with named, non-empty layers", () => {
    for (const p of projects) {
      const d = p.caseStudy.architectureDiagram;
      if (!d) continue;
      expect(d.caption.length).toBeGreaterThan(10);
      for (const layer of d.layers) expect(layer.nodes.length).toBeGreaterThan(0);
    }
  });

  it("never shows built parts in projects that are only concepts or experiments", () => {
    for (const p of projects.filter((p) => p.status === "concept" || p.status === "experimental")) {
      const parts = [
        ...p.features.map((f) => f.state),
        ...(p.caseStudy.architectureDiagram?.layers.flatMap((l) => l.nodes.map((n) => n.state)) ?? []),
        ...(p.caseStudy.milestones?.map((m) => m.state) ?? []),
      ];
      expect(parts).not.toContain("built");
    }
  });

  it("lists skills with evidence only from known sources", () => {
    const known = new Set([...experience.map((r) => r.company), ...projects.map((p) => p.name.split(" ")[0]), "4U2 Inc", "Self-study"]);
    for (const g of skills) for (const s of g.skills) for (const e of s.evidence ?? []) expect(known.has(e.where)).toBe(true);
  });
});

describe("AI examples", () => {
  it("back every principle with evidence", () => {
    for (const p of aiPrinciples) expect(p.evidence.trim().length).toBeGreaterThan(20);
  });

  it("reference existing projects", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const ex of aiExamples) if (ex.project) expect(slugs.has(ex.project)).toBe(true);
  });
});

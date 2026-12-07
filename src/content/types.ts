/**
 * Content types for the portfolio.
 *
 * All professional information lives in `src/content/*.ts` and is checked
 * against these types at build time, so a typo in a status or a missing
 * required field fails the build instead of rendering wrong content.
 *
 * Unknown information is never invented. Use `pending("...")` for anything
 * still to be supplied; the UI renders it as a clearly labelled placeholder
 * in development and hides it in production.
 */

/** Content that has not been supplied yet. */
export type Pending = { pending: string };
export type Text = string | Pending;

export const pending = (note: string): Pending => ({ pending: note });
export const isPending = (value: unknown): value is Pending =>
  typeof value === "object" && value !== null && "pending" in value;

// ─── Profile ────────────────────────────────────────────────────────────────

export interface Profile {
  name: string;
  /** Professional title, e.g. "Software Developer | AI Product Builder". */
  title: string;
  hero: {
    headline: string;
    /** Words of the headline to highlight in the accent colour. Must appear in `headline`. */
    highlight: string;
    summary: string;
  };
  about: {
    /** One or two sentences: who David is and what he enjoys doing. */
    intro: string;
    /** The career progression, oldest first. Every fact must match experience/education data. */
    chapters: AboutChapter[];
    /** A short reflection in David's own words. Never written on his behalf. */
    reflection: Text;
    /** Closing statement for the section. */
    closing: Text;
  };
  /** Areas of focus, shown in the hero "at a glance" strip. Keep to 2–4 short items. */
  focus: string[];
  /** The hero diagram: how an idea becomes a product, in order. Keep it to about four steps. */
  process: { name: string; detail: string }[];
  /** How David works. Each principle should be backed by real project practice. */
  approach: { title: string; body: string }[];
  education: { institution: string; qualification: string; start: number; end: number }[];
  /** `null` until a real address is supplied. */
  email: string | null;
  /** WhatsApp number in international format, e.g. "+254700000000". `null` hides it. */
  whatsapp: string | null;
  location: Text;
  /**
   * Only state availability David has confirmed. A `Pending` value shows a
   * placeholder in development and nothing in production. `null` hides it.
   */
  availability: Text | null;
  /** Path under /public to a CV PDF, e.g. "/cv/david-owino-cv.pdf". `null` hides the download. */
  cv: string | null;
  /** Profile photo under /public. `null` means none. */
  photo: { src: string; alt: string } | null;
  github: string;
  linkedin: string;
}

export interface AboutChapter {
  /** e.g. "2020–2024" */
  period: string;
  title: string;
  body: string;
}

// ─── Experience ─────────────────────────────────────────────────────────────

export interface YearMonth {
  year: number;
  /** 1–12. Omit when only the year is known. */
  month?: number;
}

export interface Role {
  company: string;
  title: string;
  start: YearMonth;
  /** `null` means this is a current role. */
  end: YearMonth | null;
  summary: Text;
  /** Only verifiable responsibilities. No invented metrics, team sizes or outcomes. */
  highlights: Text[];
  tech?: string[];
}

// ─── Skills ─────────────────────────────────────────────────────────────────

/**
 * Where a skill has actually been used. Skills are never self-rated:
 * the evidence speaks for itself, and a skill with no evidence makes no claim.
 * - work:     used in a professional role
 * - project:  used in one of David's own projects
 * - learning: studied or practised, not yet used in real work
 */
export type EvidenceKind = "work" | "project" | "learning";

export interface Skill {
  name: string;
  evidence?: { where: string; kind: EvidenceKind }[];
  /** Development-only prompt for missing evidence. */
  note?: Pending;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

// ─── Projects ───────────────────────────────────────────────────────────────

export type ProjectStatus =
  | "live"
  | "pre-launch"
  | "in-development"
  | "private-development"
  | "experimental"
  | "concept";

/**
 * - built:        implemented and working
 * - in-progress:  under active development
 * - planned:      designed or intended, not started
 * - experimental: exploratory; may not ship
 */
export type FeatureState = "built" | "in-progress" | "planned" | "experimental";

/**
 * - complete:   a full case study page is generated
 * - incomplete: the page is generated with a visible "in progress" label
 * - none:       no page; the card shows that a case study is coming
 */
export type CaseStudyState = "complete" | "incomplete" | "none";

export interface Decision {
  title: string;
  body: string;
}

export interface TechChoice {
  name: string;
  /** Why it was chosen for this project. */
  reason: string;
}

export interface CodeSample {
  /** Short caption explaining what the excerpt shows. */
  caption: string;
  language: "ts" | "tsx" | "js" | "dart" | "kotlin" | "sql" | "json";
  code: string;
}

/** An image under /public, with its intrinsic size. */
export interface Media {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Follows the case-study structure in the portfolio spec, in reading order. */
export interface CaseStudy {
  overview: Text;
  problem: Text;
  targetUsers: Text;
  solution: Text;
  role: Text;
  architecture: Text;
  technologyChoices: (TechChoice | Pending)[];
  decisions: (Decision | Pending)[];
  challenges: Text;
  /** Trade-offs made and lessons learned. */
  lessons: Text;
  /** Images under /public/images/projects/<slug>/. Empty shows a placeholder in development. */
  media: Media[];
  status: Text;
  /** Layered architecture, each part marked by whether it exists yet. */
  architectureDiagram?: ArchitectureDiagram;
  /** Delivery milestones, only where project documents record them. */
  milestones?: Milestone[];
  /** Optional short excerpt. Only include code David has approved for publication. */
  codeSample?: CodeSample;
}

export interface ArchNode {
  name: string;
  detail?: string;
  state: FeatureState;
}

export interface ArchLayer {
  label: string;
  nodes: ArchNode[];
  /** How this layer talks to the next one down, e.g. "intents ↓ · per-player views ↑". */
  link?: string;
}

export interface ArchitectureDiagram {
  /** One sentence describing what the diagram shows. Also used as its accessible description. */
  caption: string;
  layers: ArchLayer[];
}

export interface Milestone {
  label: string;
  detail?: string;
  state: FeatureState;
}

export interface Project {
  slug: string;
  name: string;
  /** e.g. "Fintech / Personal Finance". */
  category: string;
  /** One or two sentences for the project card. */
  summary: string;
  status: ProjectStatus;
  /** Private projects show "Private repository" instead of a GitHub link. */
  visibility: "public" | "private";
  /** Lower numbers appear first. */
  order: number;
  stack: string[];
  /** Key capabilities, each marked by whether it exists in code yet. */
  features: { label: string; state: FeatureState }[];
  /** Only real URLs. Never invent a repository or deployment. */
  links: { github?: string; live?: string };
  /** Card artwork. */
  visual: "ledger" | "cards" | "explainer" | "marketplace";
  caseStudyState: CaseStudyState;
  /**
   * featured: a full card (and case study page, if any).
   * building: a one-line "Currently building" item with no card or case study page.
   */
  listing: "featured" | "building";
  /** Card bullets that lead with results. When set, the card shows these instead of the feature tally. */
  highlights?: string[];
  /** A screenshot used as the card and case-study artwork instead of `visual`. */
  cover?: Media;
  /** What the next version adds. Listed under "Next up" in the case study; not counted as features. */
  nextUp?: string[];
  caseStudy: CaseStudy;
}

// ─── Applied AI ─────────────────────────────────────────────────────────────

/** Separates working practice from experiments and ideas. */
export type AIMaturity = "in-use" | "experiment" | "idea";

export interface AIExample {
  title: string;
  maturity: AIMaturity;
  problem: string;
  approach: string;
  value: string;
  /** Slug of a related project, if any. */
  project?: string;
}

/** How David approaches AI. Each principle must point to something he actually did. */
export interface AIPrinciple {
  title: string;
  body: string;
  evidence: string;
}

// ─── Site / SEO ─────────────────────────────────────────────────────────────

export interface SiteConfig {
  title: string;
  description: string;
  locale: string;
  keywords: string[];
}

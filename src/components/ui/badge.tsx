import type { ReactNode } from "react";
import type { AIMaturity, FeatureState, ProjectStatus } from "@/content";
import { featureLabel, maturityLabel, statusLabel } from "@/lib/labels";

export type BadgeTone = "accent" | "warn" | "neutral" | "outline";

const tones: Record<BadgeTone, string> = {
  accent: "text-accent border-accent/30 bg-accent-soft",
  warn: "text-warn border-warn/30 bg-warn/10",
  neutral: "text-muted border-line-strong bg-card",
  outline: "text-muted border-line",
};

/** Small uppercase label. `dot` adds a leading status dot. */
export function Badge({ tone = "neutral", dot = false, children }: { tone?: BadgeTone; dot?: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-wide whitespace-nowrap uppercase ${tones[tone]}`}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}

/*
 * Lime marks what is real and working. Amber marks active work.
 * Neutral marks what is planned or exploratory.
 */
const statusTone: Record<ProjectStatus, BadgeTone> = {
  live: "accent",
  "pre-launch": "accent",
  "in-development": "warn",
  "private-development": "warn",
  experimental: "neutral",
  concept: "outline",
};

export const StatusBadge = ({ status }: { status: ProjectStatus }) => (
  <Badge tone={statusTone[status]} dot>
    {statusLabel[status]}
  </Badge>
);

const featureTone: Record<FeatureState, BadgeTone> = {
  built: "accent",
  "in-progress": "warn",
  planned: "outline",
  experimental: "neutral",
};

export const FeatureBadge = ({ state }: { state: FeatureState }) => (
  <Badge tone={featureTone[state]}>{featureLabel[state]}</Badge>
);

const maturityTone: Record<AIMaturity, BadgeTone> = {
  "in-use": "accent",
  experiment: "warn",
  idea: "outline",
};

export const MaturityBadge = ({ maturity }: { maturity: AIMaturity }) => (
  <Badge tone={maturityTone[maturity]}>{maturityLabel[maturity]}</Badge>
);

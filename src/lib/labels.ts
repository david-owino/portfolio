import type { AIMaturity, EvidenceKind, FeatureState, ProjectStatus } from "@/content";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "pre-launch": "Pre-launch",
  "in-development": "In development",
  "private-development": "Private development",
  experimental: "Experimental",
  concept: "Concept",
};

export const featureLabel: Record<FeatureState, string> = {
  built: "Built",
  "in-progress": "In progress",
  planned: "Planned",
  experimental: "Experimental",
};

export const maturityLabel: Record<AIMaturity, string> = {
  "in-use": "In use",
  experiment: "Experiment",
  idea: "Idea",
};

export const evidenceLabel: Record<EvidenceKind, string> = {
  work: "Used at work",
  project: "Used in my projects",
  learning: "Learning",
};

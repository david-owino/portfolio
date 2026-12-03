import type { AIExample, AIPrinciple } from "./types";

export const aiIntro =
  "I treat AI as a practical tool: useful when it removes real friction, risky when it is trusted blindly. Each example below is labelled as in use, an experiment or an idea.";

export const aiExamples: AIExample[] = [
  {
    title: "AI-assisted development, with guardrails",
    maturity: "in-use",
    problem: "AI coding tools are fast, but unchecked they produce code that drifts from the requirements.",
    approach:
      "Written specifications come first, work happens in small committed chunks, and tests must pass before moving on. On Kadi, an AI coding assistant built the UI under a written rule that the UI holds no game logic; the rules live in a tested engine.",
    value: "Faster delivery without giving up control of correctness.",
    project: "kadi",
  },
  {
    title: "Financial insights from M-Pesa data",
    maturity: "idea",
    problem: "Transaction history is hard to interpret, so people rarely learn from their own spending.",
    approach:
      "Once Jipange has structured transaction data, use AI to turn it into plain-language insight about spending patterns and progress towards goals. Planned, not yet built.",
    value: "Personal finance advice grounded in a person's actual spending.",
    project: "jipange",
  },
  {
    title: "Explaining complex topics",
    maturity: "experiment",
    problem: "Most explanations are written for a single audience, so they are too dense for some readers and too shallow for others.",
    approach: "Exploring how AI can adapt an explanation to what a learner already knows, and how to keep it accurate.",
    value: "Information that is accessible to more people.",
    project: "ai-explainer",
  },
];

/** How David approaches AI in products. Each principle points to something he actually did. */
export const aiPrinciples: AIPrinciple[] = [
  {
    title: "Specify first, then let AI build to the spec",
    body: "AI tools work best against a clear written plan, not a vague prompt.",
    evidence: "Jipange's setup plan was written for an AI coding assistant; Kadi's rules live in a numbered specification.",
  },
  {
    title: "Keep AI away from what must be correct",
    body: "Generated code is welcome where mistakes are cheap and visible, not where they break the product.",
    evidence: "In Kadi, the AI-built UI only renders the server's view; the game rules live in a tested engine.",
  },
  {
    title: "Get the data right before adding intelligence",
    body: "Insights are only as good as the data underneath them.",
    evidence: "Jipange deliberately defers AI features until transaction ingestion and storage work.",
  },
];

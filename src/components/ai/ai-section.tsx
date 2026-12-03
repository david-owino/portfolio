import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { aiExamples, aiIntro, aiPrinciples, getProject, type AIMaturity } from "@/content";
import { MaturityBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { maturityLabel } from "@/lib/labels";
import { aiMeta } from "@/lib/section-meta";

const lanes: { maturity: AIMaturity; blurb: string }[] = [
  { maturity: "in-use", blurb: "Part of how I work today" },
  { maturity: "experiment", blurb: "Being explored; may not ship" },
  { maturity: "idea", blurb: "Planned, not yet built" },
];

/**
 * Applied AI: principles first (each tied to evidence), then examples sorted into
 * maturity lanes, so working practice is never confused with experiments or ideas.
 * Nothing here claims machine-learning expertise.
 */
export function AISection() {
  return (
    <section id="ai" aria-labelledby="ai-title" className="border-y border-line bg-surface/40">
      <div className="container-page py-24 md:py-32">
        <SectionHeader index={4} meta={aiMeta()} title="Applied AI" id="ai-title" intro={aiIntro} />

        <div className="grid gap-14 md:grid-cols-[10rem_1fr] md:gap-8">
          <div aria-hidden="true" className="hidden md:block" />
          <div className="min-w-0 space-y-14">
            <div>
              <h3 className="eyebrow mb-5">How I approach it</h3>
              <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
                {aiPrinciples.map((p, i) => (
                  <li key={p.title} className="reveal bg-bg p-6">
                    <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-3 font-medium text-text">{p.title}</p>
                    <p className="mt-2 text-sm text-muted">{p.body}</p>
                    <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-subtle">
                      <span className="text-muted">Evidence: </span>
                      {p.evidence}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {lanes.map((lane) => {
                const items = aiExamples.filter((e) => e.maturity === lane.maturity);
                if (items.length === 0) return null;
                return (
                  <div key={lane.maturity} className="flex flex-col">
                    <h3 className="flex items-center justify-between gap-3 border-b border-line pb-3">
                      <MaturityBadge maturity={lane.maturity} />
                      <span className="text-xs text-subtle">{lane.blurb}</span>
                    </h3>
                    <ul className="mt-4 flex flex-1 flex-col gap-4">
                      {items.map((ex) => {
                        const project = ex.project ? getProject(ex.project) : undefined;
                        const linkable = project && project.caseStudyState !== "none";
                        return (
                          <Card as="li" key={ex.title} className="reveal flex flex-1 flex-col bg-bg p-6">
                            <p className="sr-only">{maturityLabel[ex.maturity]}:</p>
                            <h4 className="text-lg font-medium text-text">{ex.title}</h4>
                            <dl className="mt-4 flex-1 space-y-3 text-sm">
                              {(
                                [
                                  ["Problem", ex.problem],
                                  ["Approach", ex.approach],
                                  ["Value", ex.value],
                                ] as const
                              ).map(([term, text]) => (
                                <div key={term}>
                                  <dt className="eyebrow">{term}</dt>
                                  <dd className="mt-1 text-muted">{text}</dd>
                                </div>
                              ))}
                            </dl>
                            {project && linkable && (
                              <Link
                                href={`/projects/${project.slug}`}
                                className="link mt-6 inline-flex min-h-11 items-center gap-1 self-start text-sm text-text"
                              >
                                {project.name} case study
                                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                              </Link>
                            )}
                          </Card>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown } from "lucide-react";
import type { ArchitectureDiagram as Diagram, FeatureState } from "@/content";
import { FeatureIcon, featureStateOrder } from "@/components/projects/feature-state";
import { featureLabel } from "@/lib/labels";

const nodeStyle: Record<FeatureState, string> = {
  built: "border-accent/50 bg-accent-soft",
  "in-progress": "border-warn/50 bg-warn/5",
  planned: "border-dashed border-line-strong bg-transparent",
  experimental: "border-dashed border-line-strong bg-card",
};

/**
 * Layered architecture drawn from content data. Every part shows whether it is
 * built, in progress or planned, so the diagram never implies more than exists.
 * Rendered as real HTML (lists and text), so it is readable by screen readers and responsive.
 */
export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const used = featureStateOrder.filter((s) => diagram.layers.some((l) => l.nodes.some((n) => n.state === s)));
  return (
    <figure className="not-prose">
      <figcaption className="mb-5 text-base text-muted">{diagram.caption}</figcaption>
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <ol className="space-y-0">
          {diagram.layers.map((layer, i) => (
            <li key={layer.label}>
              <div className="grid gap-3 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <p className="eyebrow pt-3">{layer.label}</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {layer.nodes.map((n) => (
                    <li key={n.name} className={`rounded-xl border p-3.5 ${nodeStyle[n.state]}`}>
                      <p className="flex items-center gap-2 text-sm font-medium text-text">
                        <FeatureIcon state={n.state} className="size-3.5" />
                        {n.name}
                        <span className="sr-only"> ({featureLabel[n.state]})</span>
                      </p>
                      {n.detail && <p className="mt-1 text-xs leading-relaxed text-muted">{n.detail}</p>}
                    </li>
                  ))}
                </ul>
              </div>
              {i < diagram.layers.length - 1 && (
                <div className="flex items-center gap-3 py-3 sm:pl-[calc(8rem+1.25rem)]" aria-hidden={layer.link ? undefined : true}>
                  <ArrowDown className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                  {layer.link && <span className="font-mono text-xs text-subtle">{layer.link}</span>}
                </div>
              )}
            </li>
          ))}
        </ol>
        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-4" aria-label="Key">
          {used.map((s) => (
            <li key={s} className="flex items-center gap-1.5 font-mono text-[0.6875rem] text-subtle">
              <FeatureIcon state={s} className="size-3.5" /> {featureLabel[s]}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

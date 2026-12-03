import type { FeatureState, Milestone } from "@/content";
import { FeatureIcon } from "@/components/projects/feature-state";
import { featureLabel } from "@/lib/labels";

const rail: Record<FeatureState, string> = {
  built: "bg-accent",
  "in-progress": "bg-warn",
  planned: "bg-line-strong",
  experimental: "bg-line-strong",
};

/** Delivery milestones as a vertical rail. Only used where project documents record them. */
export function Milestones({ items }: { items: Milestone[] }) {
  return (
    <ol className="relative">
      {items.map((m, i) => (
        <li key={m.label} className="relative grid grid-cols-[1.25rem_1fr] gap-4 pb-6 last:pb-0">
          {i < items.length - 1 && (
            <span aria-hidden="true" className={`absolute top-6 bottom-0 left-[0.5625rem] w-0.5 rounded-full ${rail[m.state]}`} />
          )}
          <span className="mt-0.5 flex size-5 items-center justify-center rounded-full bg-bg">
            <FeatureIcon state={m.state} />
          </span>
          <div>
            <p className="flex flex-wrap items-baseline gap-x-3 text-base text-text">
              {m.label}
              <span className="font-mono text-[0.6875rem] tracking-wide text-subtle uppercase">{featureLabel[m.state]}</span>
            </p>
            {m.detail && <p className="mt-0.5 text-sm text-muted">{m.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

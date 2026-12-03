import { CircleCheck, CircleDashed, CircleDot, FlaskConical } from "lucide-react";
import type { FeatureState, Project } from "@/content";
import { featureLabel } from "@/lib/labels";

/** One icon + colour per feature state, used everywhere a state is shown. */
export const featureStateOrder: FeatureState[] = ["built", "in-progress", "planned", "experimental"];

export function FeatureIcon({ state, className = "size-4" }: { state: FeatureState; className?: string }) {
  const props = { className: `${className} shrink-0`, "aria-hidden": true } as const;
  switch (state) {
    case "built":
      return <CircleCheck {...props} className={`${props.className} text-accent`} />;
    case "in-progress":
      return <CircleDot {...props} className={`${props.className} text-warn`} />;
    case "planned":
      return <CircleDashed {...props} className={`${props.className} text-subtle`} />;
    case "experimental":
      return <FlaskConical {...props} className={`${props.className} text-muted`} />;
  }
}

/** "4 built · 1 in progress · 4 planned" — counts only states that occur. */
export function FeatureTally({ features, className = "" }: { features: Project["features"]; className?: string }) {
  const counts = featureStateOrder
    .map((s) => [s, features.filter((f) => f.state === s).length] as const)
    .filter(([, n]) => n > 0);
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 ${className}`} aria-label="Feature status">
      {counts.map(([s, n]) => (
        <li key={s} className="flex items-center gap-1.5 font-mono text-xs text-muted">
          <FeatureIcon state={s} className="size-3.5" />
          {n} {featureLabel[s].toLowerCase()}
        </li>
      ))}
    </ul>
  );
}

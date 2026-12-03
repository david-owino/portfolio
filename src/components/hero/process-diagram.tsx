import type { CSSProperties } from "react";
import { Card } from "@/components/ui/card";

type Stage = { name: string; detail: string };

/**
 * "From idea to product": the hero's one visual element.
 * Plays once on load (track fills, each stage lights in turn), then rests in its
 * finished state. With reduced motion it shows the finished state immediately.
 * Animation styles live in globals.css (.process-*).
 */
export function ProcessDiagram({ stages }: { stages: Stage[] }) {
  return (
    <Card as="figure" className="hero-in bg-surface/80 p-6 [animation-delay:120ms] sm:p-7" aria-labelledby="process-caption">
      <figcaption id="process-caption" className="eyebrow mb-6 flex items-center justify-between gap-4">
        <span>From idea to product</span>
        <span className="text-subtle/80" aria-hidden="true">
          {String(stages.length).padStart(2, "0")} steps
        </span>
      </figcaption>

      <ol className="relative">
        {/* Track, its fill, and the travelling signal */}
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-[0.6875rem] w-px bg-line-strong">
          <span className="process-fill absolute inset-0 bg-accent" />
          <span className="process-signal absolute -left-[3px] size-[7px] rounded-full bg-accent shadow-[0_0_10px_2px_var(--color-accent-glow)]" />
        </span>

        {stages.map((stage, i) => (
          <li key={stage.name} className="relative flex gap-5 pb-5 last:pb-0">
            <span
              aria-hidden="true"
              style={{ "--i": i } as CSSProperties}
              className="process-node relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[0.625rem]"
            >
              {i + 1}
            </span>
            <div>
              <p className="font-medium text-text">{stage.name}</p>
              <p className="mt-0.5 text-sm text-muted">{stage.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}

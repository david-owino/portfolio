/** Total numbered sections on the home page, for the "01/05" index. */
export const SECTION_COUNT = 5;

/**
 * The "build sheet" rule that opens every section: a hairline, the section's
 * index out of the total, and an optional mono note derived from the content
 * (e.g. "2020–2026 · 3 roles"). Shared by SectionHeader and custom headers.
 */
export function SectionLabel({ index, meta }: { index: number; meta?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-line pt-5">
      <p className="font-mono text-xs tracking-wide">
        <span className="text-accent">{String(index).padStart(2, "0")}</span>
        <span className="text-subtle">/{String(SECTION_COUNT).padStart(2, "0")}</span>
      </p>
      {meta && <p className="eyebrow text-right">{meta}</p>}
    </div>
  );
}

/**
 * Section opener. The title carries the signature lime full stop.
 * The 10rem column on desktop lines content up with the section's own grid.
 */
export function SectionHeader({
  index,
  title,
  id,
  intro,
  meta,
}: {
  index: number;
  title: string;
  id: string;
  intro?: string;
  meta?: string;
}) {
  return (
    <header className="reveal mb-12 md:mb-16">
      <SectionLabel index={index} meta={meta} />
      <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-[10rem_1fr] md:gap-8">
        <div aria-hidden="true" className="hidden md:block" />
        <div>
          <h2 id={id} className="display text-section stop text-text">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{intro}</p>}
        </div>
      </div>
    </header>
  );
}

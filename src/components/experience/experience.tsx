import { experience, isPending, profile, type YearMonth } from "@/content";
import { formatYearMonth, isoYearMonth } from "@/lib/site";
import { hasContent, ContentText, PendingNote } from "@/components/ui/pending";
import { SectionHeader } from "@/components/ui/section-header";
import { TagList } from "@/components/ui/tag";
import { experienceMeta } from "@/lib/section-meta";

/** Fractional year for positioning. Year-only dates span the whole year. */
const at = (d: YearMonth, edge: "start" | "end") =>
  d.year + (d.month ? (edge === "start" ? d.month - 1 : d.month) / 12 : edge === "start" ? 0 : 1);

/**
 * A year scale showing every role and the diploma side by side, so overlapping
 * dates are visible at a glance. Decorative: the list below carries the same facts.
 */
function Timeline() {
  const rows = [
    ...experience.map((r) => ({
      key: `${r.company}-${r.title}`,
      label: r.company,
      from: at(r.start, "start"),
      to: r.end ? at(r.end, "end") : new Date().getFullYear() + 1,
      kind: "role" as const,
    })),
    ...profile.education.map((e) => ({
      key: e.institution,
      label: e.qualification.replace(/^Major in /, ""),
      from: e.start,
      to: e.end + 1,
      kind: "study" as const,
    })),
  ];
  const min = Math.floor(Math.min(...rows.map((r) => r.from)));
  const max = Math.ceil(Math.max(...rows.map((r) => r.to)));
  const years = Array.from({ length: max - min }, (_, i) => min + i);
  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  return (
    <div aria-hidden="true" className="reveal mb-14">
      <div className="relative">
        {/* Year gridlines and labels */}
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
          {years.map((y) => (
            <div key={y} className="border-l border-line first:border-l-0" />
          ))}
        </div>
        <ul className="relative space-y-4 py-2">
          {rows.map((r) => (
            <li key={r.key} className="relative h-9">
              <span
                className={`absolute inset-y-0 flex items-center overflow-hidden rounded-md px-2.5 text-xs whitespace-nowrap ${
                  r.kind === "role"
                    ? "border border-accent/40 bg-accent-soft text-text"
                    : "border border-dashed border-line-strong bg-surface text-muted"
                }`}
                style={{ left: `${pct(r.from)}%`, width: `${pct(r.to) - pct(r.from)}%` }}
              >
                {r.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-2 grid font-mono text-[0.6875rem] text-subtle" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
        {years.map((y) => (
          <span key={y} className="pl-1.5">
            <span className="sm:hidden">’{String(y).slice(2)}</span>
            <span className="hidden sm:inline">{y}</span>
          </span>
        ))}
      </div>
      <p className="mt-3 text-xs text-subtle">Roles overlap. Year-only dates are drawn across the whole year.</p>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-line bg-surface/40">
      <div className="container-page py-24 md:py-32">
        <SectionHeader index={2} meta={experienceMeta()} title="Experience" id="experience-title" />

        <div className="md:grid md:grid-cols-[10rem_1fr] md:gap-8">
          <div aria-hidden="true" className="hidden md:block" />
          <Timeline />
        </div>

        <ol>
          {experience.map((role) => (
            <li
              key={`${role.company}-${role.title}`}
              className="reveal grid gap-4 border-t border-line py-10 md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <p className="font-mono text-xs text-subtle md:pt-2">
                <time dateTime={isoYearMonth(role.start)}>{formatYearMonth(role.start)}</time>
                {" – "}
                {role.end ? <time dateTime={isoYearMonth(role.end)}>{formatYearMonth(role.end)}</time> : "Present"}
              </p>

              <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
                <div>
                  <h3 className="text-2xl font-medium text-text">{role.title}</h3>
                  <p className="mt-1 text-muted">{role.company}</p>
                  <ContentText value={role.summary} className="mt-4 text-muted" />
                </div>
                <div>
                  <ul className="space-y-2.5">
                    {role.highlights.filter(hasContent).map((h, i) =>
                      isPending(h) ? (
                        <li key={i}>
                          <PendingNote note={h.pending} />
                        </li>
                      ) : (
                        <li key={i} className="flex gap-3 text-muted">
                          <span aria-hidden="true" className="mt-[0.75rem] h-px w-3 shrink-0 bg-accent" />
                          {h}
                        </li>
                      ),
                    )}
                  </ul>
                  {role.tech && <TagList items={role.tech} className="mt-5" />}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

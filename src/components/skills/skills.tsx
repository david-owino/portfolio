import { skills, type EvidenceKind } from "@/content";
import { PendingNote } from "@/components/ui/pending";
import { SectionHeader } from "@/components/ui/section-header";
import { evidenceLabel } from "@/lib/labels";
import { skillsMeta } from "@/lib/section-meta";

/** Evidence chips: lime for professional use, outlined for projects, dashed for learning. */
const chip: Record<EvidenceKind, string> = {
  work: "border-accent/40 bg-accent-soft text-text",
  project: "border-line-strong text-muted",
  learning: "border-dashed border-line-strong text-subtle",
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-page py-24 md:py-32">
      <SectionHeader
        index={5}
        meta={skillsMeta()}
        title="Skills"
        id="skills-title"
        intro="Grouped by where they sit in a product. Instead of rating myself, each skill shows where I've actually used it."
      />

      <div className="grid gap-8 md:grid-cols-[10rem_1fr]">
        <ul className="reveal flex flex-wrap gap-2 md:flex-col md:items-start" aria-label="Key">
          {(Object.keys(evidenceLabel) as EvidenceKind[]).map((k) => (
            <li key={k} className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] ${chip[k]}`}>
              {evidenceLabel[k]}
            </li>
          ))}
        </ul>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
          {skills.map((group) => (
            <div key={group.title} className="reveal bg-bg p-6 sm:p-8">
              <h3 className="eyebrow mb-5">{group.title}</h3>
              <ul className="divide-y divide-line">
                {group.skills.map((s) => (
                  <li key={s.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
                    <span className="text-text">{s.name}</span>
                    {s.evidence && s.evidence.length > 0 ? (
                      <ul className="flex flex-wrap gap-1.5" aria-label={`Where I've used ${s.name}`}>
                        {s.evidence.map((e) => (
                          <li key={e.where} className={`rounded-full border px-2 py-0.5 font-mono text-[0.6875rem] ${chip[e.kind]}`}>
                            {e.where}
                            <span className="sr-only"> ({evidenceLabel[e.kind]})</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      s.note && <PendingNote note={s.note.pending} className="w-full" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { GraduationCap, MapPin } from "lucide-react";
import { isPending, profile } from "@/content";
import { hasContent, PendingNote } from "@/components/ui/pending";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutMeta } from "@/lib/section-meta";

/**
 * About: one short paragraph (background and how David works), with education,
 * location and working principles beside it. Facts come from profile.about,
 * which must match the experience and education data.
 */
export function About() {
  const { about, approach, education, location } = profile;
  return (
    <section id="about" aria-labelledby="about-title" className="container-page py-24 md:py-32">
      <SectionHeader index={3} meta={aboutMeta()} title="About" id="about-title" />

      <div className="grid gap-14 md:grid-cols-[10rem_1fr] md:gap-8">
        <div aria-hidden="true" className="hidden md:block" />
        <div className="grid gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="reveal text-xl leading-relaxed text-pretty text-text sm:text-2xl">{about.intro}</p>

          </div>

          <aside className="reveal space-y-10" aria-label="Background">
            <div>
              <h3 className="eyebrow mb-4">Education</h3>
              <ul className="space-y-4">
                {education.map((e) => (
                  <li key={e.institution} className="flex gap-3">
                    <GraduationCap className="mt-1 size-4 shrink-0 text-subtle" aria-hidden="true" />
                    <div>
                      <p className="text-text">{e.qualification}</p>
                      <p className="text-sm text-muted">{e.institution}</p>
                      <p className="mt-0.5 font-mono text-xs text-subtle">
                        {e.start} – {e.end}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {hasContent(location) && (
              <div>
                <h3 className="eyebrow mb-4">Based in</h3>
                {isPending(location) ? (
                  <PendingNote note={location.pending} />
                ) : (
                  <p className="flex items-center gap-3 text-text">
                    <MapPin className="size-4 text-subtle" aria-hidden="true" />
                    {location}
                  </p>
                )}
              </div>
            )}

            <div>
              <h3 className="eyebrow mb-4">How I work</h3>
              <ul className="space-y-5">
                {approach.map((a) => (
                  <li key={a.title} className="border-l border-line-strong pl-4">
                    <p className="text-text">{a.title}</p>
                    <p className="mt-1 text-sm text-muted">{a.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

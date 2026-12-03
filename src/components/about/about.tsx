import { GraduationCap, MapPin } from "lucide-react";
import { isPending, profile } from "@/content";
import { ContentText, hasContent, PendingNote } from "@/components/ui/pending";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutMeta } from "@/lib/section-meta";

/**
 * About: a short intro, then the career told as a dated progression
 * (foundations → engineering → products), a reflection in David's own words,
 * and the closing statement. Facts come from profile.about, which must match
 * the experience and education data.
 */
export function About() {
  const { about, approach, education, location } = profile;
  return (
    <section id="about" aria-labelledby="about-title" className="container-page py-24 md:py-32">
      <SectionHeader index={1} meta={aboutMeta()} title="About" id="about-title" />

      <div className="grid gap-14 md:grid-cols-[10rem_1fr] md:gap-8">
        <div aria-hidden="true" className="hidden md:block" />
        <div className="grid gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="reveal text-xl leading-relaxed text-pretty text-text sm:text-2xl">{about.intro}</p>

            <ol className="mt-12 space-y-0" aria-label="Career progression">
              {about.chapters.map((c, i) => (
                <li key={c.title} className="reveal relative grid gap-2 pb-10 pl-8 last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-6 sm:pl-0">
                  {/* Rail: a dot per chapter joined by a hairline (mobile: left rail; desktop: beside the period). */}
                  <span aria-hidden="true" className="absolute top-2 left-0 size-2 rounded-full bg-accent sm:left-[7.25rem]" />
                  {i < about.chapters.length - 1 && (
                    <span aria-hidden="true" className="absolute top-5 bottom-1 left-[3px] w-px bg-line-strong sm:left-[calc(7.25rem+3px)]" />
                  )}
                  <p className="font-mono text-xs tracking-wide text-subtle sm:pt-1">{c.period}</p>
                  <div className="sm:pl-8">
                    <h3 className="text-lg font-medium text-text">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {hasContent(about.reflection) && (
              <div className="reveal mt-12">
                <ContentText value={about.reflection} className="text-lg leading-relaxed text-muted" />
              </div>
            )}

            {hasContent(about.closing) && (
              <blockquote className="reveal mt-12 border-l-2 border-accent pl-6">
                <ContentText value={about.closing} className="text-xl leading-relaxed text-pretty text-text" />
              </blockquote>
            )}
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

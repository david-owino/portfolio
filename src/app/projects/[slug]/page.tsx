import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { FeatureIcon, FeatureTally, featureStateOrder } from "@/components/projects/feature-state";
import { Milestones } from "@/components/projects/milestones";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectArt } from "@/components/projects/project-art";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { ContentText, hasContent, PendingNote } from "@/components/ui/pending";
import { TagList } from "@/components/ui/tag";
import { caseStudyProjects, getProject, isPending, profile, type Text } from "@/content";
import { featureLabel, statusLabel } from "@/lib/labels";
import { showPending, siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.caseStudyState === "none") return {};
  const title = `${project.name} case study`;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description: project.summary, url },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

/** Builds a stable, unique id for a section heading. */
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Block({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  const id = `cs-${slugify(title)}`;
  return (
    <section aria-labelledby={id} className="reveal border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 id={id} className="flex items-baseline gap-4 text-2xl font-medium text-text">
        <span className="font-mono text-xs text-accent">{String(n).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.caseStudyState === "none") notFound();
  const cs = project.caseStudy;

  const text = (t: Text) => hasContent(t);
  const choices = cs.technologyChoices.filter((c) => !isPending(c) || showPending);
  const decisions = cs.decisions.filter((d) => !isPending(d) || showPending);
  const groups = featureStateOrder
    .map((s) => ({ state: s, items: project.features.filter((f) => f.state === s) }))
    .filter((g) => g.items.length > 0);

  // Numbered in render order; sections without content are skipped and numbering stays continuous.
  let n = 0;
  const ordered = [...caseStudyProjects()].sort((a, b) => a.order - b.order);
  const next = ordered[(ordered.findIndex((p) => p.slug === slug) + 1) % ordered.length]!;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          headline: `${project.name} case study`,
          description: project.summary,
          url: `${siteUrl}/projects/${project.slug}`,
          genre: project.category,
          author: { "@type": "Person", name: profile.name, url: siteUrl },
          keywords: project.stack.join(", "),
          creativeWorkStatus: statusLabel[project.status],
        }}
      />

      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="atmosphere grain pointer-events-none absolute inset-0" />
        <div className="container-page relative pt-10 pb-14 sm:pt-14 md:pb-20">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> All projects
          </Link>

          <div className="hero-in mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow">Case study · {project.category}</p>
              <h1 className="display text-hero stop mt-4 text-text">{project.name}</h1>
              <div className="mt-6 flex flex-wrap gap-2">
                <StatusBadge status={project.status} />
                {project.caseStudyState === "incomplete" && <Badge tone="outline">Case study in progress</Badge>}
              </div>
              <p className="mt-6 max-w-xl text-xl text-pretty text-muted">{project.summary}</p>
              <ProjectLinks project={project} className="mt-4" />
            </div>
            <ProjectArt
              project={project}
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="aspect-[400/228] rounded-2xl border border-line"
            />
          </div>
        </div>
      </header>

      <div className="container-page grid gap-14 py-16 md:py-24 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Project summary">
          <dl className="space-y-8">
            <div>
              <dt className="eyebrow mb-2">Status</dt>
              <dd className="text-text">{statusLabel[project.status]}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-3">Features</dt>
              <dd>
                <FeatureTally features={project.features} className="flex-col items-start" />
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Source</dt>
              <dd className="text-text">{project.visibility === "private" ? "Private repository" : "Public repository"}</dd>
            </div>
            {project.stack.length > 0 && (
              <div>
                <dt className="eyebrow mb-3">Stack</dt>
                <dd>
                  <TagList items={project.stack} label="Technology stack" />
                </dd>
              </div>
            )}
          </dl>
        </aside>

        <div className="max-w-3xl min-w-0">
          {text(cs.overview) && (
            <Block n={++n} title="Overview">
              <ContentText value={cs.overview} />
            </Block>
          )}
          {text(cs.problem) && (
            <Block n={++n} title="The problem">
              <ContentText value={cs.problem} />
            </Block>
          )}
          {text(cs.targetUsers) && (
            <Block n={++n} title="Target users">
              <ContentText value={cs.targetUsers} />
            </Block>
          )}
          {text(cs.solution) && (
            <Block n={++n} title="The solution">
              <ContentText value={cs.solution} />
            </Block>
          )}
          {text(cs.role) && (
            <Block n={++n} title="My role">
              <ContentText value={cs.role} />
            </Block>
          )}
          {(text(cs.architecture) || cs.architectureDiagram) && (
            <Block n={++n} title="Technical architecture">
              <ContentText value={cs.architecture} />
              {cs.architectureDiagram && <ArchitectureDiagram diagram={cs.architectureDiagram} />}
            </Block>
          )}
          {choices.length > 0 && (
            <Block n={++n} title="Technology choices">
              <dl className="divide-y divide-line border-y border-line">
                {choices.map((c, i) =>
                  isPending(c) ? (
                    <div key={i} className="py-4">
                      <PendingNote note={c.pending} />
                    </div>
                  ) : (
                    <div key={c.name} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                      <dt className="font-mono text-sm text-text">{c.name}</dt>
                      <dd className="text-base text-muted">{c.reason}</dd>
                    </div>
                  ),
                )}
              </dl>
            </Block>
          )}
          {decisions.length > 0 && (
            <Block n={++n} title="Implementation decisions">
              <ul className="grid gap-4 sm:grid-cols-2">
                {decisions.map((d, i) =>
                  isPending(d) ? (
                    <li key={i} className="sm:col-span-2">
                      <PendingNote note={d.pending} />
                    </li>
                  ) : (
                    <li key={d.title} className="rounded-xl border border-line bg-surface p-5">
                      <h3 className="text-base font-medium text-text">{d.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
                    </li>
                  ),
                )}
              </ul>
            </Block>
          )}
          {cs.codeSample && (
            <Block n={++n} title="In the code">
              <figure>
                <pre className="overflow-x-auto rounded-xl border border-line bg-surface p-5 font-mono text-sm leading-relaxed text-text">
                  <code>{cs.codeSample.code}</code>
                </pre>
                <figcaption className="mt-3 text-sm text-subtle">{cs.codeSample.caption}</figcaption>
              </figure>
            </Block>
          )}
          {text(cs.challenges) && (
            <Block n={++n} title="Challenges encountered">
              <ContentText value={cs.challenges} />
            </Block>
          )}
          {text(cs.lessons) && (
            <Block n={++n} title="Trade-offs & lessons learned">
              <ContentText value={cs.lessons} />
            </Block>
          )}
          {(cs.media.length > 0 || showPending) && (
            <Block n={++n} title="Screenshots">
              {cs.media.length > 0 ? (
                <div className="grid gap-4">
                  {cs.media.map((m) => (
                    <Image
                      key={m.src}
                      src={m.src}
                      alt={m.alt}
                      width={m.width}
                      height={m.height}
                      sizes="(min-width: 1024px) 48rem, 100vw"
                      className="rounded-xl border border-line"
                    />
                  ))}
                </div>
              ) : (
                <PendingNote
                  note={`Add screenshots to /public/images/projects/${project.slug}/ and list them in caseStudy.media`}
                />
              )}
            </Block>
          )}
          <Block n={++n} title="Current status">
            <ContentText value={cs.status} />
            <div className="grid gap-6 sm:grid-cols-2">
              {groups.map((g) => (
                <div key={g.state}>
                  <h3 className="flex items-center gap-2 font-mono text-xs tracking-wide text-subtle uppercase">
                    <FeatureIcon state={g.state} className="size-3.5" />
                    {featureLabel[g.state]} · {g.items.length}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {g.items.map((f) => (
                      <li key={f.label} className="text-base text-muted">
                        {f.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {project.nextUp && project.nextUp.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-xs tracking-wide text-subtle uppercase">
                    <FeatureIcon state="planned" className="size-3.5" />
                    Next up · v2
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.nextUp.map((item) => (
                      <li key={item} className="text-base text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {cs.milestones && cs.milestones.length > 0 && (
              <div className="pt-4">
                <h3 className="eyebrow mb-5">Milestones</h3>
                <Milestones items={cs.milestones} />
              </div>
            )}
          </Block>
        </div>
      </div>

      {ordered.length > 1 && (
        <nav aria-label="Next case study" className="border-t border-line">
          <Link href={`/projects/${next.slug}`} className="group container-page flex items-center justify-between gap-6 py-12 md:py-16">
            <span>
              <span className="eyebrow block">Next case study</span>
              <span className="display mt-2 block text-4xl text-text transition-colors group-hover:text-accent sm:text-5xl">
                {next.name}
              </span>
            </span>
            <ArrowRight
              className="size-8 shrink-0 text-subtle transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent"
              aria-hidden="true"
            />
          </Link>
        </nav>
      )}
    </article>
  );
}

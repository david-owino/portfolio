import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/content";
import { FeatureTally } from "@/components/projects/feature-state";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectArt } from "@/components/projects/project-art";
import { StatusBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TagList } from "@/components/ui/tag";

/**
 * A full-width editorial row: artwork on one side, the project's facts on the
 * other (alternating on desktop). The whole row opens the case study, if one exists.
 */
export function ProjectCard({ project, index, flip = false }: { project: Project; index: number; flip?: boolean }) {
  const titleId = `project-${project.slug}`;
  const hasPage = project.caseStudyState !== "none";

  return (
    <Card
      as="article"
      interactive
      aria-labelledby={titleId}
      className="reveal group grid overflow-hidden bg-bg lg:grid-cols-2"
    >
      <ProjectArt
        project={project}
        sizes="(min-width: 1024px) 36rem, 100vw"
        className={`aspect-[400/228] border-b border-line transition-[filter] duration-500 group-hover:brightness-110 lg:aspect-auto lg:min-h-full lg:border-b-0 ${
          flip ? "lg:order-2 lg:border-l" : "lg:border-r"
        }`}
      />

      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow">
            <span className="text-accent">P{String(index).padStart(2, "0")}</span>
            <span className="text-line-strong"> / </span>
            {project.category}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h3 id={titleId} className="display text-3xl text-text sm:text-4xl">
            {hasPage ? (
              // Stretched link: the whole row opens the case study.
              <Link
                href={`/projects/${project.slug}`}
                data-stretched
                className="card-link after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="mt-4 text-muted">{project.summary}</p>

        {project.highlights?.length ? (
          <ul className="mt-6 space-y-2" aria-label="Highlights">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm text-muted">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        ) : (
          <FeatureTally features={project.features} className="mt-6" />
        )}

        {project.stack.length > 0 && <TagList items={project.stack} max={6} label="Technology stack" className="mt-5" />}

        {/* Flexible spacer keeps the footer at the bottom of the row with at least 2rem above it. */}
        <div aria-hidden="true" className="min-h-8 flex-1" />
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-line pt-4">
          {hasPage ? (
            <span className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-text">
              {project.caseStudyState === "incomplete" ? "Read case study (in progress)" : "Read case study"}
              <ArrowRight
                className="size-4 text-accent transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          ) : (
            <span className="inline-flex min-h-11 items-center text-sm text-subtle">Case study coming once there is work to show</span>
          )}
          <ProjectLinks project={project} />
        </div>
      </div>

      {hasPage && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-accent ring-offset-2 ring-offset-bg group-has-[.card-link:focus-visible]:ring-2"
        />
      )}
    </Card>
  );
}

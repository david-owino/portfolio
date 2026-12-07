import { sortedProjects } from "@/content";
import { ProjectCard } from "@/components/projects/project-card";
import { StatusBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { projectsMeta } from "@/lib/section-meta";

export function Projects() {
  const featured = sortedProjects().filter((p) => p.listing === "featured");
  const building = sortedProjects().filter((p) => p.listing === "building");
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page py-24 md:py-32">
      <SectionHeader
        index={1}
        meta={projectsMeta()}
        title="Projects"
        id="projects-title"
        intro="Shipped work comes first, with a case study on the problem, the architecture and the trade-offs. Projects still in progress are listed below, and nothing claims to be launched before it is."
      />
      <div className="grid gap-6 lg:gap-8">
        {featured.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i + 1} flip={i % 2 === 1} />
        ))}
      </div>

      {building.length > 0 && (
        <div className="reveal mt-16">
          <h3 className="eyebrow">Currently building</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {building.map((p) => (
              <li key={p.slug} className="grid gap-2 py-5 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="text-lg font-medium text-text">{p.name}</span>
                <span className="text-muted">{p.summary}</span>
                <span>
                  <StatusBadge status={p.status} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

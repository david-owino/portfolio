import { sortedProjects } from "@/content";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeader } from "@/components/ui/section-header";
import { projectsMeta } from "@/lib/section-meta";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page py-24 md:py-32">
      <SectionHeader
        index={3}
        meta={projectsMeta()}
        title="Projects"
        id="projects-title"
        intro="Products I'm building, each with a case study on the problem, the architecture and the trade-offs. Every feature is marked as built, in progress, planned or experimental, and nothing claims to be launched before it is."
      />
      <div className="grid gap-6 lg:gap-8">
        {sortedProjects().map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i + 1} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import type { Project } from "@/content";
import { ProjectVisual } from "@/components/projects/project-visual";

/** A project's screenshot (`cover`) when it has one, otherwise its custom artwork. */
export function ProjectArt({ project, className = "", sizes }: { project: Project; className?: string; sizes: string }) {
  if (!project.cover) return <ProjectVisual visual={project.visual} className={className} />;
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <Image src={project.cover.src} alt={project.cover.alt} fill sizes={sizes} className="object-cover object-center" />
    </div>
  );
}

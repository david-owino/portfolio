import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/content";
import { GitHubIcon } from "@/components/ui/icons";

/** GitHub / live links, or an honest note when the code is private. */
export function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  const { github, live } = project.links;
  const linkClass =
    "relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover:text-text";
  return (
    <div className={`flex flex-wrap items-center gap-x-5 ${className}`}>
      {github ? (
        <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <GitHubIcon className="size-4" /> Source
        </a>
      ) : (
        project.visibility === "private" && (
          <span className="inline-flex min-h-11 items-center gap-1.5 text-sm text-subtle">
            <Lock className="size-3.5" aria-hidden="true" /> Private repository
          </span>
        )
      )}
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Live demo <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

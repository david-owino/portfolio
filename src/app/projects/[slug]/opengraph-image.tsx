import { caseStudyProjects, getProject } from "@/content";
import { statusLabel } from "@/lib/labels";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project case study by David Owino";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudyProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return ogImage({
    eyebrow: `Case study · ${project ? statusLabel[project.status] : ""}`,
    title: project?.name ?? "Case study",
    subtitle: project?.summary,
    footer: project?.stack.slice(0, 3).join(" · ") ?? "",
  });
}

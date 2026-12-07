import Link from "next/link";
import { experience, profile, sortedProjects } from "@/content";
import { formatYearMonth } from "@/lib/site";

/**
 * The hero's "at a glance" strip: the answers a recruiter scans for first.
 * Every value comes from the content files. Nothing here is typed by hand.
 */
export function AtAGlance() {
  const role = experience[0];
  const education = profile.education[0];
  const shipped = sortedProjects().filter((p) => p.status === "live");

  const cells: { label: string; value: React.ReactNode; sub?: string }[] = [];

  // Proof first: what's live.
  if (shipped.length > 0) {
    cells.push({
      label: "Shipped",
      value: (
        <span>
          {shipped.map((p, i) => (
            <span key={p.slug}>
              {p.caseStudyState !== "none" ? (
                <Link href={`/projects/${p.slug}`} className="link">
                  {p.name}
                </Link>
              ) : (
                p.name
              )}
              {i < shipped.length - 1 && <span className="text-subtle"> · </span>}
            </span>
          ))}
        </span>
      ),
      sub: shipped.length === 1 ? `Live · ${shipped[0]!.category.split(" / ").pop()}` : "Live",
    });
  }

  if (role) {
    cells.push({
      label: role.end ? "Most recent role" : "Current role",
      value: role.title,
      sub: `${role.company} · ${formatYearMonth(role.start)} – ${role.end ? formatYearMonth(role.end) : "Present"}`,
    });
  }
  if (education) {
    cells.push({
      label: "Education",
      value: education.qualification,
      sub: `${education.institution} · ${education.end}`,
    });
  }
  if (profile.focus.length > 0) {
    cells.push({ label: "Focus", value: profile.focus.join(" · ") });
  }

  return (
    <dl
      aria-label="At a glance"
      className="hero-in mt-16 grid gap-px border border-line bg-line [animation-delay:160ms] sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
    >
      {cells.map((c) => (
        <div key={c.label} className="bg-bg px-5 py-5">
          <dt className="eyebrow flex items-center gap-2">
            <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
            {c.label}
          </dt>
          <dd className="mt-2 text-text">{c.value}</dd>
          {c.sub && <dd className="mt-0.5 text-sm text-subtle">{c.sub}</dd>}
        </div>
      ))}
    </dl>
  );
}

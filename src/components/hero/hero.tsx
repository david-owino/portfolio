import { ArrowRight } from "lucide-react";
import { isPending, profile } from "@/content";
import { AtAGlance } from "@/components/hero/at-a-glance";
import { ProcessDiagram } from "@/components/hero/process-diagram";
import { ButtonLink } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { PendingNote } from "@/components/ui/pending";
import { contactCta } from "@/lib/nav";

const socialLink = "inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-text";

/**
 * Answers, in reading order: who David is (eyebrow, name in the summary),
 * what he builds (headline), why it matters (summary), and where to go next (CTAs, links).
 */
export function Hero() {
  const { name, title, hero, availability, github, linkedin, process } = profile;

  // Highlight the configured closing words of the headline in the accent colour.
  const at = hero.headline.lastIndexOf(hero.highlight);
  const lead = at >= 0 ? hero.headline.slice(0, at) : hero.headline;
  const highlight = at >= 0 ? hero.headline.slice(at) : "";

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="atmosphere grain pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />

      <div className="container-page relative pt-12 pb-20 sm:pt-16 md:pb-24 lg:pt-20 lg:pb-28">
        <p className="hero-in eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-muted">{name}</span>
          {title.split("|").map((part) => (
            // Separator and label stay together, so a line never ends with a lone "/".
            <span key={part} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
              <span>{part.trim()}</span>
            </span>
          ))}
        </p>

        <h1 id="hero-title" className="hero-in display text-hero mt-6 max-w-[14ch] text-balance text-text sm:max-w-none">
          {lead}
          {highlight && <em>{highlight}</em>}
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start lg:gap-16">
          <div className="hero-in [animation-delay:80ms]">
            <p className="max-w-xl text-lg text-pretty text-muted sm:text-xl">{hero.summary}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="#projects">
                Explore My Work
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink href={contactCta.href} variant="secondary">
                {contactCta.label}
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a href={github} target="_blank" rel="noopener noreferrer" className={socialLink}>
                <GitHubIcon className="size-4" /> GitHub
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={socialLink}>
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
              {/* Only confirmed availability is shown. Pending → dev placeholder, hidden in production. */}
              {availability !== null &&
                (isPending(availability) ? (
                  <PendingNote note={availability.pending} />
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-muted">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {availability}
                  </span>
                ))}
            </div>
          </div>

          <ProcessDiagram stages={process} />
        </div>

        <AtAGlance />
      </div>
    </section>
  );
}

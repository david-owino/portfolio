import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/content";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { navHref, navItems } from "@/lib/nav";

const socialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-text";

export function Footer() {
  const { name, title, github, linkedin, email } = profile;
  return (
    <footer id="site-footer" className="border-t border-line">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <p className="text-text">{name}</p>
          <p className="mt-1 text-sm text-subtle">{title}</p>
          <div className="mt-5 flex gap-3">
            <a href={github} target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="GitHub">
              <GitHubIcon className="size-4" />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="LinkedIn">
              <LinkedInIcon className="size-4" />
            </a>
            {email && (
              <a href={`mailto:${email}`} className={socialClass} aria-label="Email">
                <Mail className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-1 text-sm sm:grid-cols-3">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={navHref(n.id)} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-text">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-xs text-subtle">
          <p>
            © {new Date().getFullYear()} {name}
          </p>
          <a href="#main" className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-text">
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

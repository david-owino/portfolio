import { ArrowUpRight, Download, Mail, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/content";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyButton } from "@/components/contact/copy-button";
import { ButtonLink } from "@/components/ui/button";
import { contactFormEnabled } from "@/lib/env";
import { PendingNote } from "@/components/ui/pending";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { showPending } from "@/lib/site";
import { SectionLabel } from "@/components/ui/section-header";
import { contactMeta } from "@/lib/section-meta";

function ContactRow({
  href,
  icon,
  label,
  value,
  external,
  action,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
  action?: ReactNode;
}) {
  return (
    <li className="group relative flex items-center gap-4 border-b border-line py-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:text-accent">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="eyebrow">{label}</p>
        <a
          href={href}
          data-stretched
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="mt-0.5 block truncate text-lg text-text after:absolute after:inset-0 after:content-[''] sm:text-xl"
        >
          {value}
        </a>
      </div>
      {action}
      <ArrowUpRight
        className="size-5 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        aria-hidden="true"
      />
    </li>
  );
}

/** "+254700000000" → "+254 700 000 000". Other formats are shown as given. */
function formatPhone(n: string) {
  const m = n.match(/^\+(\d{3})(\d{3})(\d{3})(\d{3})$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]}` : n;
}

export function Contact() {
  const { email, whatsapp, linkedin, github, cv } = profile;
  // Server-side check: the form renders only when an email provider is configured.
  const formEnabled = contactFormEnabled();

  const links = (
    <ul className="border-t border-line">
      {email ? (
        <ContactRow
          href={`mailto:${email}`}
          icon={<Mail className="size-4" aria-hidden="true" />}
          label="Email"
          value={email}
          action={<CopyButton value={email} label="Copy email address" />}
        />
      ) : (
        showPending && (
          <li className="border-b border-line py-5">
            <PendingNote note="Add your email address in src/content/profile.ts (profile.email)" />
          </li>
        )
      )}
      {whatsapp && (
        <ContactRow
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
          external
          icon={<MessageCircle className="size-4" aria-hidden="true" />}
          label="WhatsApp"
          value={formatPhone(whatsapp)}
        />
      )}
      <ContactRow href={linkedin} external icon={<LinkedInIcon className="size-4" />} label="LinkedIn" value="David Owino" />
      <ContactRow href={github} external icon={<GitHubIcon className="size-4" />} label="GitHub" value="@david-owino" />
    </ul>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="atmosphere grain pointer-events-none absolute inset-0 rotate-180" />
      <div className="container-page relative py-24 md:py-32">
        <SectionLabel index={6} meta={contactMeta()} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="reveal">
            <h2 id="contact-title" className="display text-section text-balance text-text">
              Have a problem worth solving? <em>Let&apos;s talk.</em>
            </h2>
            {/* No availability claim here: that is only shown once confirmed (profile.availability). */}
            <p className="mt-6 max-w-md text-lg text-muted">
              Whether you&apos;re hiring, have a product in mind or want to collaborate, tell me what you&apos;re working
              on and I&apos;ll get back to you.
            </p>
            {cv && (
              <ButtonLink href={cv} download variant="secondary" className="mt-8">
                <Download className="size-4" aria-hidden="true" /> Download CV (PDF)
              </ButtonLink>
            )}
            {formEnabled && <div className="mt-10">{links}</div>}
          </div>

          <div className="reveal lg:pt-2">
            {formEnabled ? (
              <div className="rounded-2xl border border-line bg-surface/80 p-6 sm:p-8">
                <h3 className="mb-6 text-lg font-medium text-text">Send a message</h3>
                <ContactForm />
              </div>
            ) : (
              links
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

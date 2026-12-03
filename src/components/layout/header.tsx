"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { contactCta, currentNav, navHref, navItems, type NavId } from "@/lib/nav";

type Props = { name: string; github: string; linkedin: string };

/** Elements outside the header that become inert while the mobile menu is open. */
const OUTSIDE = ["main", "site-footer"];

export function Header({ name, github, linkedin }: Props) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<NavId | null>("top");
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const current = currentNav(pathname, section);

  // Solid background once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the section in view (home page only): the last nav section whose top has
  // passed 45% of the viewport, or Contact once the page bottom is reached. Computed
  // from positions on every scroll, so jumps (links, Back to top) are always correct.
  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let next: NavId = "top";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) next = item.id;
      }
      setSection(atBottom ? "contact" : next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  // Open menu: lock scroll, make the page inert, focus the first link, close on Escape.
  useEffect(() => {
    if (!open) return;
    const outside = OUTSIDE.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    outside.forEach((el) => el.setAttribute("inert", ""));
    // Wait a frame: the panel only becomes visible (and focusable) once styles apply.
    const frame = requestAnimationFrame(() => panel.current?.querySelector<HTMLAnchorElement>("a")?.focus());

    // Keep Tab cycling between the menu button and the menu's links.
    const focusables = () =>
      [menuButton.current, ...(panel.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter(
        (el): el is HTMLElement => el !== null,
      );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      const inside = items.includes(document.activeElement as HTMLElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      outside.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // 4. A section link chosen from the mobile menu scrolls only after the menu has
  // closed and the page is scrollable and no longer inert again.
  const pendingScroll = useRef<string | null>(null);
  useEffect(() => {
    if (open || !pendingScroll.current) return;
    const id = pendingScroll.current;
    pendingScroll.current = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (id === "top") window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    history.pushState(null, "", navHref(id));
  }, [open]);

  // Close the menu when the viewport reaches desktop width, or the route changes.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const close = () => setOpen(false);

  /** Mobile menu link: on the home page, close first and then scroll. Elsewhere, navigate normally. */
  const onMenuLink = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      pendingScroll.current = id;
    }
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-bg/90 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={close}
          aria-label={`${name}, home`}
          className="inline-flex min-h-11 items-center font-mono text-sm tracking-tight text-text transition-colors hover:text-accent"
        >
          {name.toLowerCase().replace(" ", ".")}
          <span className="text-accent" aria-hidden="true">
            _
          </span>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <nav aria-label="Main">
            <ul className="flex items-center">
              {navItems.map((item) => {
                const isCurrent = current === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={navHref(item.id)}
                      aria-current={isCurrent ? "true" : undefined}
                      className={`relative block px-2.5 py-2 text-sm transition-colors lg:px-3 ${
                        isCurrent ? "text-text" : "text-muted hover:text-text"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-300 motion-reduce:transition-none lg:inset-x-3 ${
                          isCurrent ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ButtonLink href={contactCta.href} size="sm">
            {contactCta.label}
          </ButtonLink>
        </div>

        <button
          ref={menuButton}
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-text transition-colors hover:bg-card md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu. `invisible` removes it from the tab order and accessibility tree when closed. */}
      <div
        id="mobile-nav"
        ref={panel}
        className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col border-t border-line bg-bg duration-300 ease-out motion-reduce:transition-none md:hidden ${
          // Opening: visible immediately (so focus can move in). Closing: hidden after the fade.
          open
            ? "visible translate-y-0 opacity-100 transition-[opacity,transform]"
            : "invisible -translate-y-2 opacity-0 transition-[opacity,transform,visibility]"
        }`}
      >
        <nav aria-label="Mobile" className="container-page flex-1 overflow-y-auto py-4">
          <ul>
            {navItems.map((item, i) => {
              const isCurrent = current === item.id;
              return (
                <li key={item.id} className="border-b border-line">
                  <a
                    href={navHref(item.id)}
                    onClick={onMenuLink(item.id)}
                    aria-current={isCurrent ? "true" : undefined}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className={`font-mono text-xs ${isCurrent ? "text-accent" : "text-subtle"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`display text-3xl ${isCurrent ? "text-accent" : "text-text"}`}>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="container-page space-y-4 border-t border-line pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <ButtonLink href={contactCta.href} onClick={onMenuLink("contact")} className="w-full">
            {contactCta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <div className="flex justify-center gap-6 text-sm">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-text"
            >
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-text"
            >
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export const navItems = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

/** The always-visible contact action in the header and mobile menu. */
export const contactCta = { label: "Let's Talk", href: "/#contact" } as const;

/** Section links work from any page: "/#about" scrolls in place on the home page. */
export const navHref = (id: string) => (id === "top" ? "/" : `/#${id}`);

/**
 * Which nav item is current. On the home page it follows the section in view;
 * on a case study page it is always "projects".
 */
export const currentNav = (pathname: string, activeSection: NavId | null): NavId | null => {
  if (pathname === "/") return activeSection;
  if (pathname.startsWith("/projects/")) return "projects";
  return null;
};

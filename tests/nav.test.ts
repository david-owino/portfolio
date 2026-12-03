import { describe, expect, it } from "vitest";
import { contactCta, currentNav, navHref, navItems } from "@/lib/nav";

describe("navigation", () => {
  it("matches the spec's six items, in order", () => {
    expect(navItems.map((n) => n.label)).toEqual(["Home", "About", "Experience", "Projects", "Skills", "Contact"]);
  });

  it("builds links that work from any page", () => {
    expect(navHref("top")).toBe("/");
    expect(navHref("about")).toBe("/#about");
    expect(contactCta.href).toBe("/#contact");
  });

  it("follows the section in view on the home page", () => {
    expect(currentNav("/", "experience")).toBe("experience");
  });

  it("marks Projects as current on case study pages", () => {
    expect(currentNav("/projects/kadi", "about")).toBe("projects");
  });

  it("marks nothing as current on other pages", () => {
    expect(currentNav("/missing", "about")).toBeNull();
  });
});

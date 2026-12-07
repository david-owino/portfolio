import { describe, expect, it } from "vitest";
import { aboutMeta, contactMeta, experienceMeta, projectsMeta } from "@/lib/section-meta";

// These notes are computed from content. If content changes, update the expectations.
describe("section header notes", () => {
  it("summarise education", () => expect(aboutMeta()).toBe("Computer Science · 2024"));
  it("summarise the experience range and count", () => expect(experienceMeta()).toBe("2020–2026 · 3 roles"));
  it("count live projects and those in progress", () => expect(projectsMeta()).toBe("1 live · 2 in progress"));
  it("list only contact channels that exist", () => expect(contactMeta()).toBe("Email · WhatsApp · LinkedIn · GitHub"));
});

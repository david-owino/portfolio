import { describe, expect, it } from "vitest";
import { aboutMeta, aiMeta, contactMeta, experienceMeta, projectsMeta } from "@/lib/section-meta";

// These notes are computed from content. If content changes, update the expectations.
describe("section header notes", () => {
  it("summarise education", () => expect(aboutMeta()).toBe("Major in Computer Science · 2024"));
  it("summarise the experience range and count", () => expect(experienceMeta()).toBe("2020–2026 · 3 roles"));
  it("count projects and those in development", () => expect(projectsMeta()).toBe("4 projects · 1 in development"));
  it("count AI examples by maturity, in order", () => expect(aiMeta()).toBe("1 in use · 1 experiment · 1 idea"));
  it("list only contact channels that exist", () => expect(contactMeta()).toBe("Email · WhatsApp · LinkedIn · GitHub"));
});

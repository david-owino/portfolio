import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { validateContact } from "@/lib/contact";

vi.mock("server-only", () => ({}));
let ip = "203.0.113.1";
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": ip }) }));

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Remote role",
  message: "Hello David, I'd like to talk about a remote developer role.",
};

const form = (fields: Record<string, string>, startedAt = Date.now() - 10_000) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  f.set("startedAt", String(startedAt));
  return f;
};

describe("validateContact", () => {
  it("accepts a complete message and trims whitespace", () => {
    const { values, errors } = validateContact({ ...valid, name: "  Ada Lovelace  " });
    expect(errors).toEqual({});
    expect(values.name).toBe("Ada Lovelace");
  });

  it("reports every missing field", () => {
    expect(Object.keys(validateContact({}).errors).sort()).toEqual(["email", "message", "name", "subject"]);
  });

  it("rejects malformed email addresses", () => {
    for (const email of ["ada", "ada@", "ada@example", "a b@example.com"])
      expect(validateContact({ ...valid, email }).errors.email).toBeDefined();
  });

  it("enforces length limits", () => {
    expect(validateContact({ ...valid, message: "too short" }).errors.message).toMatch(/at least 20/);
    expect(validateContact({ ...valid, message: "x".repeat(5001) }).errors.message).toMatch(/at most 5000/);
    expect(validateContact({ ...valid, name: "A" }).errors.name).toBeDefined();
  });

  it("ignores non-string input", () => {
    expect(validateContact({ ...valid, name: 42 as unknown as string }).errors.name).toBeDefined();
  });
});

describe("sendContact server action", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.resetModules(); // fresh in-memory rate limiter per test
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "owner@example.com";
    ip = `203.0.113.${Math.floor(Math.random() * 250)}`;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
  });

  const load = async () => (await import("@/app/actions/contact")).sendContact;

  it("sends a valid message as plain text with reply-to set to the sender", async () => {
    const send = await load();
    const res = await send({ status: "idle" }, form(valid));
    expect(res).toEqual({ status: "success" });
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer re_test_key");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ to: ["owner@example.com"], reply_to: "ada@example.com", subject: "[Portfolio] Remote role" });
    expect(body.html).toBeUndefined();
  });

  it("returns field errors and the entered values without sending", async () => {
    const send = await load();
    const res = await send({ status: "idle" }, form({ ...valid, email: "nope" }));
    expect(res.status).toBe("invalid");
    if (res.status === "invalid") {
      expect(res.errors.email).toBeDefined();
      expect(res.values.message).toBe(valid.message);
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("silently drops honeypot and too-fast submissions", async () => {
    const send = await load();
    expect(await send({ status: "idle" }, form({ ...valid, company: "Spam Inc" }))).toEqual({ status: "success" });
    expect(await send({ status: "idle" }, form(valid, Date.now()))).toEqual({ status: "success" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports provider failures honestly and keeps the message", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const send = await load();
    const res = await send({ status: "idle" }, form(valid));
    expect(res.status).toBe("error");
    if (res.status === "error") expect(res.values.message).toBe(valid.message);
  });

  it("refuses to send when no provider is configured", async () => {
    delete process.env.RESEND_API_KEY;
    const send = await load();
    expect((await send({ status: "idle" }, form(valid))).status).toBe("error");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rate limits a visitor after 5 messages per hour", async () => {
    const send = await load();
    for (let i = 0; i < 5; i++) expect((await send({ status: "idle" }, form(valid))).status).toBe("success");
    const sixth = await send({ status: "idle" }, form(valid));
    expect(sixth.status).toBe("error");
    expect(fetchMock).toHaveBeenCalledTimes(5);
  });
});

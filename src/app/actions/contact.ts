"use server";

import { headers } from "next/headers";
import { CONTACT_LIMITS, validateContact, type ContactState } from "@/lib/contact";
import { contactConfig } from "@/lib/env";

/**
 * Best-effort rate limit: 5 submissions per visitor per hour, per server instance.
 * Serverless instances don't share memory, so this slows abuse rather than
 * guaranteeing a hard limit. For a hard limit, back it with a shared store (e.g. Redis).
 */
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return false;
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const { values, errors } = validateContact({
    name: form.get("name"),
    email: form.get("email"),
    subject: form.get("subject"),
    message: form.get("message"),
  });

  // Bots: a filled honeypot or an implausibly fast submission. Reply as if it worked,
  // so bots learn nothing, but send nothing.
  const honeypot = String(form.get("company") ?? "");
  const startedAt = Number(form.get("startedAt"));
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < CONTACT_LIMITS.minFillMs;
  if (honeypot || tooFast) return { status: "success" };

  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values };

  const config = contactConfig();
  if (!config) {
    return { status: "error", message: "The contact form isn't available right now. Please use LinkedIn instead.", values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many messages in a short time. Please try again later.", values };
  }

  try {
    const res = await fetch(config.apiUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: values.email,
        subject: `[Portfolio] ${values.subject}`,
        // Plain text only: no HTML is built from user input.
        text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Log the status only. Never log the message or the sender's details.
      console.error(`Contact form: email provider responded ${res.status}`);
      return { status: "error", message: "Your message couldn't be sent. Please try again, or reach me on LinkedIn.", values };
    }
    return { status: "success" };
  } catch {
    console.error("Contact form: email provider request failed");
    return { status: "error", message: "Your message couldn't be sent. Please try again, or reach me on LinkedIn.", values };
  }
}

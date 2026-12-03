import "server-only";

/**
 * Server-only configuration. Importing this from client code fails the build,
 * so secrets can never reach the browser bundle.
 */

export type ContactConfig = {
  apiKey: string;
  to: string;
  from: string;
  /** Overridable for tests; defaults to Resend's API. */
  apiUrl: string;
};

/**
 * The contact form is enabled only when an email provider is configured:
 * RESEND_API_KEY and CONTACT_TO_EMAIL must both be set.
 */
export function contactConfig(): ContactConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !to) return null;
  return {
    apiKey,
    to,
    // Resend's shared sender works without a verified domain (delivery to your own inbox).
    // After verifying a domain, set CONTACT_FROM_EMAIL, e.g. "Portfolio <hello@yourdomain.com>".
    from: process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio contact form <onboarding@resend.dev>",
    apiUrl: process.env.CONTACT_API_URL?.trim() || "https://api.resend.com/emails",
  };
}

export const contactFormEnabled = () => contactConfig() !== null;

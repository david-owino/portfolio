import type { YearMonth } from "@/content";

/**
 * Canonical site URL: NEXT_PUBLIC_SITE_URL, then Vercel's production URL,
 * then localhost. Never hard-code a domain that hasn't been registered.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/**
 * Placeholders for missing content are shown in development and hidden in
 * production builds, so visitors never see "to be added" notes.
 * Set NEXT_PUBLIC_SHOW_PENDING=true to preview them in a production build.
 */
export const showPending =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PENDING === "true";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const formatYearMonth = (d: YearMonth) =>
  d.month ? `${MONTHS[d.month - 1]} ${d.year}` : String(d.year);

/** Machine-readable value for <time dateTime>. */
export const isoYearMonth = (d: YearMonth) =>
  d.month ? `${d.year}-${String(d.month).padStart(2, "0")}` : String(d.year);

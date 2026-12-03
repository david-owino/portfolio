/**
 * Contact form validation, shared by the browser (instant feedback) and the
 * server action (authoritative). No dependencies, so it is safe on both sides.
 */

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 20, max: 5000 },
  /** Submissions faster than this after the form loaded are treated as bots. */
  minFillMs: 3000,
} as const;

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<Record<ContactField, unknown>>): {
  values: ContactValues;
  errors: ContactErrors;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const values: ContactValues = {
    name: str(input.name),
    email: str(input.email),
    subject: str(input.subject),
    message: str(input.message),
  };
  const L = CONTACT_LIMITS;
  const errors: ContactErrors = {};

  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length < L.name.min) errors.name = `Name must be at least ${L.name.min} characters.`;
  else if (values.name.length > L.name.max) errors.name = `Name must be at most ${L.name.max} characters.`;

  if (!values.email) errors.email = "Please enter your email address.";
  else if (values.email.length > L.email.max || !EMAIL.test(values.email))
    errors.email = "Please enter a valid email address, like name@example.com.";

  if (!values.subject) errors.subject = "Please add a subject.";
  else if (values.subject.length < L.subject.min) errors.subject = `Subject must be at least ${L.subject.min} characters.`;
  else if (values.subject.length > L.subject.max) errors.subject = `Subject must be at most ${L.subject.max} characters.`;

  if (!values.message) errors.message = "Please write a message.";
  else if (values.message.length < L.message.min)
    errors.message = `Message must be at least ${L.message.min} characters, so I have enough to reply to.`;
  else if (values.message.length > L.message.max) errors.message = `Message must be at most ${L.message.max} characters.`;

  return { values, errors };
}

/** State returned by the server action and rendered by the form. */
export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: ContactErrors; values: ContactValues }
  | { status: "error"; message: string; values: ContactValues }
  | { status: "success" };

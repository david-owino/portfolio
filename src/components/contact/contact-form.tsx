"use client";

import { ArrowRight, CircleCheck } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { TextArea, TextField } from "@/components/ui/field";
import { CONTACT_LIMITS, validateContact, type ContactErrors, type ContactField, type ContactState } from "@/lib/contact";

const FIELDS: ContactField[] = ["name", "email", "subject", "message"];

/**
 * Contact form. Validates in the browser first (instant, accessible feedback),
 * then the server action validates again and sends. Works without JavaScript:
 * the form posts to the server action and re-renders with the result.
 */
export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  // Set at hydration; the honeypot timing check ignores implausibly fast submissions.
  const [startedAt] = useState(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const errors: ContactErrors = { ...(state.status === "invalid" ? state.errors : {}), ...clientErrors };
  const values = state.status === "invalid" || state.status === "error" ? state.values : undefined;

  // After a server response: clear the form on success, move focus to the result.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
    if (state.status === "success" || state.status === "error") statusRef.current?.focus();
    if (state.status === "invalid") focusFirstInvalid(state.errors);
  }, [state]);

  const focusFirstInvalid = (errs: ContactErrors) => {
    const first = FIELDS.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const data = new FormData(e.currentTarget);
    const { errors: errs } = validateContact(Object.fromEntries(FIELDS.map((f) => [f, data.get(f)])));
    setClientErrors(errs);
    if (Object.keys(errs).length > 0) {
      e.preventDefault();
      focusFirstInvalid(errs);
    }
  };

  // Clear a field's client error as soon as it becomes valid.
  const onBlurOrInput = (field: ContactField) => (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!clientErrors[field]) return;
    const { errors: errs } = validateContact({ [field]: e.currentTarget.value } as Record<ContactField, string>);
    if (!errs[field]) setClientErrors(({ [field]: _removed, ...rest }) => rest);
  };

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate aria-describedby="contact-form-note" className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Name"
          name="name"
          autoComplete="name"
          required
          maxLength={CONTACT_LIMITS.name.max}
          defaultValue={values?.name}
          error={errors.name}
          onInput={onBlurOrInput("name")}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={CONTACT_LIMITS.email.max}
          defaultValue={values?.email}
          error={errors.email}
          onInput={onBlurOrInput("email")}
        />
      </div>
      <TextField
        label="Subject"
        name="subject"
        required
        maxLength={CONTACT_LIMITS.subject.max}
        defaultValue={values?.subject}
        error={errors.subject}
        onInput={onBlurOrInput("subject")}
      />
      <TextArea
        label="Message"
        name="message"
        required
        maxLength={CONTACT_LIMITS.message.max}
        hint={`At least ${CONTACT_LIMITS.message.min} characters.`}
        defaultValue={values?.message}
        error={errors.message}
        onInput={onBlurOrInput("message")}
      />

      {/* Spam protection: humans never see or fill this field. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-xs text-subtle">
          All fields are required. Your details are only used to reply to you.
        </p>
        <Button type="submit" disabled={pending} aria-disabled={pending} className="sm:min-w-40">
          {pending ? "Sending…" : "Send message"}
          {!pending && <ArrowRight className="size-4" aria-hidden="true" />}
        </Button>
      </div>

      {/* Result, announced to screen readers and focused after a response. */}
      <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        {state.status === "success" && (
          <p className="flex items-start gap-3 rounded-xl border border-accent/40 bg-accent-soft p-4 text-text">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            Thanks, your message has been sent. I&apos;ll get back to you by email.
          </p>
        )}
        {state.status === "error" && (
          <p className="rounded-xl border border-warn/40 bg-warn/10 p-4 text-text">{state.message}</p>
        )}
      </div>
    </form>
  );
}

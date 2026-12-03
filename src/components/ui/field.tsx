import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

/**
 * Accessible form fields: visible label, optional hint, and an error message
 * linked through aria-describedby and aria-invalid.
 */
type Shared = { label: string; name: string; hint?: string; error?: string };

const control =
  "w-full rounded-xl border bg-surface px-4 py-3 text-base text-text placeholder:text-subtle transition-colors duration-200 hover:border-muted focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function fieldIds(name: string, hint?: string, error?: string) {
  const id = `field-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return { id, describedBy };
}

function FieldShell({ id, label, hint, error, required, children }: Shared & { id: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm text-text">
        {label}
        {required && (
          <span className="text-subtle" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-warn">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ label, name, hint, error, className = "", ...props }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const { id, describedBy } = fieldIds(name, hint, error);
  return (
    <FieldShell id={id} label={label} name={name} hint={hint} error={error} required={props.required}>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${control} ${error ? "border-warn" : "border-input"} min-h-12 ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

export function TextArea({ label, name, hint, error, className = "", ...props }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { id, describedBy } = fieldIds(name, hint, error);
  return (
    <FieldShell id={id} label={label} name={name} hint={hint} error={error} required={props.required}>
      <textarea
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${control} ${error ? "border-warn" : "border-input"} min-h-40 resize-y ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

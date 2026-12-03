import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary: "border border-line-strong text-text hover:border-accent/70 hover:bg-card",
  ghost: "text-muted hover:text-text",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
};

export const buttonClass = (variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") =>
  `${base} ${variants[variant]} ${sizes[size]} ${extra}`;

type Common = { variant?: ButtonVariant; size?: ButtonSize; children: ReactNode };

/** A link styled as a button. Use for navigation (anchors, routes, downloads). */
export function ButtonLink({
  variant,
  size,
  className = "",
  children,
  ...props
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass(variant, size, className)} {...props}>
      {children}
    </a>
  );
}

/** A real <button>. Use for actions (submit, toggle, copy). */
export function Button({
  variant,
  size,
  className = "",
  type = "button",
  children,
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

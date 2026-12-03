import type { ElementType, HTMLAttributes, ReactNode } from "react";

/**
 * Interactive cards share one hover/focus treatment across the site:
 * a stronger border and a lime top edge that draws in from the left.
 */
const interactiveClass =
  "relative transition-colors duration-300 hover:border-line-strong focus-within:border-line-strong " +
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-0.5 before:origin-left " +
  "before:scale-x-0 before:bg-accent before:transition-transform before:duration-500 before:ease-out " +
  "hover:before:scale-x-100 focus-within:before:scale-x-100 motion-reduce:before:transition-none";

/** Surface container. `interactive` adds the shared hover and focus treatment. */
export function Card({
  as: Tag = "div",
  interactive = false,
  className = "",
  children,
  ...props
}: { as?: ElementType; interactive?: boolean; children: ReactNode } & HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={`rounded-2xl border border-line bg-surface ${interactive ? interactiveClass : ""} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

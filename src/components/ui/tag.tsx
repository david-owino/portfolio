/** Technology tags. Use a list so screen readers announce the count. */
export function TagList({ items, max, label = "Technologies", className = "" }: { items: string[]; max?: number; label?: string; className?: string }) {
  const shown = max ? items.slice(0, max) : items;
  const extra = items.length - shown.length;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {shown.map((t) => (
        <li key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted">
          {t}
        </li>
      ))}
      {extra > 0 && <li className="px-1 py-0.5 font-mono text-xs text-subtle">+{extra} more</li>}
    </ul>
  );
}

import { isPending, type Text } from "@/content";
import { showPending } from "@/lib/site";

/** Visible, clearly-marked placeholder for content David has not supplied yet. */
export function PendingNote({ note, className = "" }: { note: string; className?: string }) {
  if (!showPending) return null;
  return (
    <p
      className={`rounded-md border border-dashed border-warn/40 bg-warn/5 px-3 py-2 font-mono text-xs leading-relaxed text-warn ${className}`}
    >
      <span className="font-semibold">To be added:</span> {note}
    </p>
  );
}

/** Renders a content `Text`: a paragraph, or a placeholder when pending. */
export function ContentText({ value, className = "" }: { value: Text; className?: string }) {
  if (isPending(value)) return <PendingNote note={value.pending} />;
  return <p className={className}>{value}</p>;
}

/** True when the value has real content, or a placeholder that will be shown. */
export const hasContent = (value: Text) => !isPending(value) || showPending;

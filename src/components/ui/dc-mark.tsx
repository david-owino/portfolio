import { DC_CURSOR, DC_LETTERS_PATH, DC_LETTERS_TRANSFORM, DC_VIEWBOX } from "@/lib/brand";

/**
 * The "dc_" mark for the nav bar. The letters take the text colour (currentColor);
 * the cursor uses the accent and blinks like a terminal cursor (`.dc-cursor` in
 * globals.css), holding still under prefers-reduced-motion. Decorative: give the
 * surrounding link its accessible name.
 */
export function DcMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox={DC_VIEWBOX} aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path transform={DC_LETTERS_TRANSFORM} d={DC_LETTERS_PATH} fill="currentColor" />
      <rect className="dc-cursor" {...DC_CURSOR} />
    </svg>
  );
}

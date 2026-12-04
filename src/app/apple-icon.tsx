import { ImageResponse } from "next/og";
import { DC_CURSOR, DC_LETTERS_PATH, DC_LETTERS_TRANSFORM, DC_VIEWBOX } from "@/lib/brand";

// Home-screen icon for iOS. A full-bleed square: iOS rounds the corners itself,
// so the tile has no radius (unlike app/icon.svg). Generated once at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${DC_VIEWBOX}" width="180" height="180"><rect width="64" height="64" fill="#111315"/><path transform="${DC_LETTERS_TRANSFORM}" d="${DC_LETTERS_PATH}" fill="#F4F5F0"/><rect x="${DC_CURSOR.x}" y="${DC_CURSOR.y}" width="${DC_CURSOR.width}" height="${DC_CURSOR.height}" fill="#A3FF38"/></svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <img src={`data:image/svg+xml,${encodeURIComponent(svg)}`} width={180} height={180} alt="" />
    ),
    size,
  );
}

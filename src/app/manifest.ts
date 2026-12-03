import type { MetadataRoute } from "next";
import { profile, site } from "@/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: profile.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#111315",
    theme_color: "#111315",
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}

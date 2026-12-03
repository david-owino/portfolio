import { profile } from "@/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${profile.name}: Software Developer`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Software developer",
    title: profile.hero.headline,
    footer: "Full-stack · Product · Applied AI",
  });
}

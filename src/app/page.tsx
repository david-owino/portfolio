import { About } from "@/components/about/about";
import { AISection } from "@/components/ai/ai-section";
import { Contact } from "@/components/contact/contact";
import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Projects } from "@/components/projects/projects-section";
import { Skills } from "@/components/skills/skills";
import { profile, site } from "@/content";
import { siteUrl } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: "Software Developer",
  description: site.description,
  ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
  sameAs: [profile.github, profile.linkedin],
  alumniOf: profile.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
  knowsAbout: ["Web development", "React", "TypeScript", "Next.js", "PostgreSQL", "Supabase", "Applied AI"],
};

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <AISection />
      <Skills />
      <Contact />
    </>
  );
}

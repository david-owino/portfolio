import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

// Next.js already marks not-found responses noindex, so no robots setting here (it would duplicate the tag).
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-5xl text-text sm:text-6xl">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be out of date. The work you&apos;re looking for is probably on the home page.</p>
      <ButtonLink href="/" variant="secondary" className="mt-8">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back home
      </ButtonLink>
    </section>
  );
}

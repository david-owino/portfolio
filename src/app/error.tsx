"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="display mt-4 text-5xl text-text">This page failed to load.</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 text-sm text-text hover:bg-card"
      >
        Try again
      </button>
    </section>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent)]">Error</p>
      <h1 className="heading-xl mt-6">Something went wrong.</h1>
      <p className="body-lg mt-6 max-w-xl">
        An unexpected error occurred. Please try again.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-primary">Try again <ArrowRight size={16} /></button>
        <Link href="/" className="btn-secondary">Go home</Link>
      </div>
    </section>
  );
}

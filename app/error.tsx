"use client";

import { useEffect } from "react";
import Link from "next/link";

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
    <div className="flex min-h-screen items-center justify-center bg-[var(--site-offwhite)] px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--site-charcoal)]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[var(--site-muted)]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-md bg-[var(--brand-gold)] px-4 py-2 text-sm font-medium text-[var(--brand-green-deep)]"
            type="button"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-[var(--site-line)] bg-white px-4 py-2 text-sm font-medium text-[var(--site-charcoal)]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

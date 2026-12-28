import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--site-offwhite)] px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-[var(--site-charcoal)]">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-[var(--site-charcoal)]">Page not found</h2>
        <p className="mt-2 text-sm text-[var(--site-muted)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-[var(--brand-gold)] px-4 py-2 text-sm font-medium text-[var(--brand-green-deep)]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

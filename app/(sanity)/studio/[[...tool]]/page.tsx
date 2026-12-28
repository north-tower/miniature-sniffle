/**
 * Sanity Studio authoring environment.
 * Catch-all under /studio: https://nextjs.org/docs/routing/dynamic-routes#catch-all-routes
 */

import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import { metadata as studioMetadata, viewport } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const instant = false;

export { viewport };

export const metadata: Metadata = {
  ...studioMetadata,
  robots: { index: false, follow: false },
};

async function StudioRuntime() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense fallback={null}>
        <StudioRuntime />
      </Suspense>
      <NextStudio config={config} />
    </>
  );
}

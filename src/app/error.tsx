"use client";

import { CircleAlert, RefreshCw } from "lucide-react";
import Link from "next/link";

// Shown instead of a blank screen when a page crashes while it is being drawn
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-16 text-center">
      <CircleAlert className="h-12 w-12 text-error" aria-hidden="true" />
      <h1 className="mt-4 text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 max-w-md text-base-content/75">
        This page could not be shown. Please try again. If it keeps happening, go back to the home page.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => retry()} className="btn btn-primary">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}

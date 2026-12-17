import type { Metadata } from "next";
import BatchBrowser from "@/components/batch/BatchBrowser";

export const metadata: Metadata = {
  title: "Browse batches",
  description: "Search and filter the harvest batches that are open for pre-order on KrishiHaat.",
};

// BatchBrowser reads the search and filters from the URL. loading.tsx in this folder is shown
// until that is possible (and while moving to this page).
export default function BatchesPage() {
  return (
    <main className="container-page flex-1 py-8 lg:py-12">
      <p className="eyebrow">Marketplace</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Browse harvest batches</h1>
      <p className="mt-3 max-w-2xl text-lg text-base-content/75">
        Every batch below is open for pre-order. Search by batch title or crop, filter by category and district, and
        sort by price or harvest date.
      </p>
      <div className="mt-8">
        <BatchBrowser />
      </div>
    </main>
  );
}

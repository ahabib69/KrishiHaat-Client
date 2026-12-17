import type { Metadata } from "next";
import BatchBrowser from "@/components/batch/BatchBrowser";
import MarketplaceHeading from "@/components/batch/MarketplaceHeading";

export const metadata: Metadata = {
  title: "Browse batches",
  description: "Search and filter the harvest batches that are open for pre-order on KrishiHaat.",
};

// BatchBrowser reads the search and filters from the URL. loading.tsx in this folder is shown
// until that is possible (and while moving to this page).
export default function BatchesPage() {
  return (
    <main className="container-page flex-1 py-8 lg:py-12">
      <MarketplaceHeading />
      <div className="mt-8">
        <BatchBrowser />
      </div>
    </main>
  );
}

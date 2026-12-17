import type { Metadata } from "next";
import BatchDetails from "@/components/batch/BatchDetails";

// BatchDetails puts the title of the batch in the browser tab once it has loaded
export const metadata: Metadata = {
  title: "Batch details",
};

export default function BatchDetailsPage() {
  return (
    <main className="container-page flex-1 py-8 lg:py-12">
      <BatchDetails />
    </main>
  );
}

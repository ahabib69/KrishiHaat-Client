import BatchDetailsSkeleton from "@/components/batch/BatchDetailsSkeleton";

export default function BatchDetailsLoading() {
  return (
    <main className="container-page flex-1 py-8 lg:py-12">
      <BatchDetailsSkeleton />
    </main>
  );
}

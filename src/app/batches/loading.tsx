import { BatchGridSkeleton } from "@/components/batch/BatchGrid";

export default function BatchesLoading() {
  return (
    <main className="container-page flex-1 py-8 lg:py-12">
      <div className="skeleton h-4 w-28" />
      <div className="skeleton mt-3 h-10 w-80 max-w-full" />
      <div className="skeleton mt-4 h-6 w-full max-w-2xl" />
      <div className="skeleton mt-8 h-28 w-full" />
      <div className="mt-8">
        <BatchGridSkeleton count={9} />
      </div>
    </main>
  );
}

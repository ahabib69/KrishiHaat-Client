"use client";

import { ArrowRight, Sprout } from "lucide-react";
import Link from "next/link";
import BatchGrid, { BatchGridSkeleton } from "@/components/batch/BatchGrid";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { usePublicData } from "@/hooks/usePublicData";
import type { BatchListResponse } from "@/types/batch";

const LATEST_COUNT = 6;

// The six newest open batches. GET /api/batches sends the newest first, so the first six of page 1 are enough.
const LatestBatches = () => {
  const { data, error, isLoading, retry } = usePublicData<BatchListResponse>("/batches");

  if (isLoading) {
    return <BatchGridSkeleton count={LATEST_COUNT} />;
  }

  if (error || !data) {
    return (
      <ErrorState
        title="We could not load the latest batches"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  if (data.batches.length === 0) {
    return (
      <EmptyState
        icon={Sprout}
        title="No batches are open right now"
        message="Operators add new batches as each harvest gets closer. Please check again soon."
      />
    );
  }

  return (
    <>
      <BatchGrid batches={data.batches.slice(0, LATEST_COUNT)} />
      {data.total > LATEST_COUNT && (
        <div className="mt-10 text-center">
          <Link href="/batches" className="btn btn-outline btn-primary">
            View all {data.total} open batches
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </>
  );
};

export default LatestBatches;

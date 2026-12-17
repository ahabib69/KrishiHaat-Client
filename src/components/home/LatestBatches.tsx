"use client";

import { ArrowRight, Sprout } from "lucide-react";
import Link from "next/link";
import BatchGrid, { BatchGridSkeleton } from "@/components/batch/BatchGrid";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useLanguage } from "@/hooks/useLanguage";
import { usePublicData } from "@/hooks/usePublicData";
import type { BatchListResponse } from "@/types/batch";

const LATEST_COUNT = 6;

// The six newest open batches. GET /api/batches sends the newest first, so the first six of page 1 are enough.
const LatestBatches = () => {
  const { t } = useLanguage();
  const { data, error, isLoading, retry } = usePublicData<BatchListResponse>("/batches");

  if (isLoading) {
    return <BatchGridSkeleton count={LATEST_COUNT} />;
  }

  if (error || !data) {
    return (
      <ErrorState
        title={t.home.latestError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (data.batches.length === 0) {
    return (
      <EmptyState
        icon={Sprout}
        title={t.home.noOpenBatchesTitle}
        message={t.home.noOpenBatchesText}
      />
    );
  }

  return (
    <>
      <BatchGrid batches={data.batches.slice(0, LATEST_COUNT)} />
      {data.total > LATEST_COUNT && (
        <div className="mt-10 text-center">
          <Link href="/batches" className="btn btn-outline btn-primary">
            {t.home.viewAll(data.total)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </>
  );
};

export default LatestBatches;

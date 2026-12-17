"use client";

import { useLanguage } from "@/hooks/useLanguage";

// Grey blocks in the shape of the batch details page, shown while the batch is loading
const BatchDetailsSkeleton = () => {
  const { t } = useLanguage();

  return (
    <div role="status" aria-label={t.batches.loadingOne}>
      <div className="skeleton h-4 w-56" />
      <div className="skeleton mt-6 h-6 w-40" />
      <div className="skeleton mt-3 h-10 w-full max-w-xl" />
      <div className="skeleton mt-3 h-5 w-72 max-w-full" />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="skeleton aspect-[4/3] w-full" />
        <div className="skeleton h-96 w-full" />
      </div>
    </div>
  );
};

export default BatchDetailsSkeleton;

"use client";

import { useLanguage } from "@/hooks/useLanguage";
import type { Batch } from "@/types/batch";
import BatchCard from "./BatchCard";

const gridClassName = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

// Three cards per row on a laptop, two on a tablet, one on a phone
const BatchGrid = ({ batches }: { batches: Batch[] }) => {
  return (
    <ul className={gridClassName}>
      {batches.map((batch) => (
        <li key={batch._id}>
          <BatchCard batch={batch} />
        </li>
      ))}
    </ul>
  );
};

// Grey cards in the shape of the real ones, shown while the batches are loading
export const BatchGridSkeleton = ({ count }: { count: number }) => {
  const { t } = useLanguage();

  return (
    <div role="status" aria-label={t.batches.loading} className={gridClassName}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-box border border-base-300 bg-base-100">
          <div className="skeleton aspect-[4/3] rounded-none" />
          <div className="p-5">
            <div className="skeleton h-4 w-24" />
            <div className="skeleton mt-2 h-6 w-full" />
            <div className="skeleton mt-2 h-6 w-2/3" />
            <div className="skeleton mt-4 h-4 w-3/4" />
            <div className="skeleton mt-2 h-4 w-1/2" />
            <div className="mt-6 flex items-end justify-between">
              <div className="skeleton h-12 w-28" />
              <div className="skeleton h-8 w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BatchGrid;

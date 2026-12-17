"use client";

import { CalendarDays } from "lucide-react";
import Link from "next/link";
import ErrorState from "@/components/shared/ErrorState";
import { useLanguage } from "@/hooks/useLanguage";
import { usePublicData } from "@/hooks/usePublicData";
import type { Crop } from "@/types/batch";

// The crops of the catalog with the season each one is harvested in (GET /api/crops).
// A crop links to the marketplace search for its name.
const HarvestCalendar = () => {
  const { t } = useLanguage();
  const { data, error, isLoading, retry } = usePublicData<{ data: Crop[] }>("/crops");

  if (isLoading) {
    return (
      <div role="status" aria-label={t.home.calendarLoading} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="skeleton h-24 w-full" />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <ErrorState
        title={t.home.calendarError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (data.data.length === 0) {
    return <p className="text-base-content/75">{t.home.calendarEmpty}</p>;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.data.map((crop) => (
        <li key={crop._id}>
          <Link
            href={`/batches?search=${encodeURIComponent(crop.name)}`}
            className="flex h-full flex-col rounded-box border border-base-300 bg-base-100 p-5 transition-colors hover:border-primary"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-secondary">
              {t.common.categories[crop.category] ?? crop.category}
            </span>
            <span className="mt-1 font-display text-xl font-semibold">{crop.name}</span>
            <span className="mt-2 flex items-center gap-2 text-sm text-base-content/75">
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              {crop.season}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default HarvestCalendar;

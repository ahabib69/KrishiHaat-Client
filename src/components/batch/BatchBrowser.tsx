"use client";

import { SearchX } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { usePublicData } from "@/hooks/usePublicData";
import { BATCHES_PER_PAGE, buildBatchQuery, getBatchesHref, readBatchFilters } from "@/lib/batch";
import type { BatchFilters as Filters, BatchListResponse } from "@/types/batch";
import BatchFilters from "./BatchFilters";
import BatchGrid, { BatchGridSkeleton } from "./BatchGrid";
import Pagination from "./Pagination";

// The marketplace: search, filters, sorting and pages of GET /api/batches.
//
// Search, filters, sort order and page number are kept in the URL and nowhere else.
// That is why reloading, sharing the link and the back button all show the same result.
// The query names are the ones the API uses: search, category, district, sort, page.
const BatchBrowser = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const filters = readBatchFilters(searchParams);
  const query = buildBatchQuery(filters);
  const { data, error, isLoading, retry } = usePublicData<BatchListResponse>(query ? `/batches?${query}` : "/batches");

  // A new search, filter or sort order starts again from page 1
  const handleChange = (changes: Partial<Filters>) => {
    router.push(getBatchesHref({ ...filters, ...changes, page: 1 }), { scroll: false });
  };

  const handleClear = () => {
    router.push("/batches", { scroll: false });
  };

  const hasFilters = Boolean(filters.search || filters.category || filters.district);
  const firstItem = data ? (data.page - 1) * BATCHES_PER_PAGE + 1 : 0;

  return (
    <div>
      <BatchFilters filters={filters} onChange={handleChange} onClear={handleClear} />

      <div className="mt-8" aria-busy={isLoading}>
        {isLoading && (
          <>
            <div className="skeleton mb-5 h-5 w-48" />
            <BatchGridSkeleton count={BATCHES_PER_PAGE} />
          </>
        )}

        {error && <ErrorState title="We could not load the batches" message={error.message} onRetry={retry} />}

        {data && data.total === 0 && (
          <EmptyState
            icon={SearchX}
            title={hasFilters ? "No batches match your search" : "No batches are open right now"}
            message={
              hasFilters
                ? "Try another word, or remove a filter to see more of the harvest."
                : "Operators add new batches as each harvest gets closer. Please check again soon."
            }
          >
            {hasFilters && (
              <button type="button" onClick={handleClear} className="btn btn-primary">
                Clear filters
              </button>
            )}
          </EmptyState>
        )}

        {/* A page number after the last page, for example an old link after batches were closed */}
        {data && data.total > 0 && data.batches.length === 0 && (
          <EmptyState
            icon={SearchX}
            title={`There is no page ${filters.page}`}
            message={`These results have ${data.totalPages} ${data.totalPages === 1 ? "page" : "pages"}.`}
          >
            <Link href={getBatchesHref({ ...filters, page: 1 })} className="btn btn-primary">
              Go to the first page
            </Link>
          </EmptyState>
        )}

        {data && data.batches.length > 0 && (
          <>
            <p role="status" className="mb-5 text-sm text-base-content/75">
              Showing {firstItem}&ndash;{firstItem + data.batches.length - 1} of {data.total}{" "}
              {data.total === 1 ? "batch" : "batches"}
            </p>
            <BatchGrid batches={data.batches} />
            <div className="mt-10">
              <Pagination
                page={data.page}
                totalPages={data.totalPages}
                getHref={(page) => getBatchesHref({ ...filters, page })}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BatchBrowser;

"use client";

import { SearchX } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useLanguage } from "@/hooks/useLanguage";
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
  const { t } = useLanguage();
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

        {error && <ErrorState title={t.batches.loadError} message={error.message} onRetry={retry} />}

        {data && data.total === 0 && (
          <EmptyState
            icon={SearchX}
            title={hasFilters ? t.batches.noMatchTitle : t.batches.noOpenTitle}
            message={hasFilters ? t.batches.noMatchText : t.batches.noOpenText}
          >
            {hasFilters && (
              <button type="button" onClick={handleClear} className="btn btn-primary">
                {t.batches.clearFilters}
              </button>
            )}
          </EmptyState>
        )}

        {/* A page number after the last page, for example an old link after batches were closed */}
        {data && data.total > 0 && data.batches.length === 0 && (
          <EmptyState
            icon={SearchX}
            title={t.batches.noPageTitle(filters.page)}
            message={t.batches.pageCount(data.totalPages)}
          >
            <Link href={getBatchesHref({ ...filters, page: 1 })} className="btn btn-primary">
              {t.batches.goToFirstPage}
            </Link>
          </EmptyState>
        )}

        {data && data.batches.length > 0 && (
          <>
            <p role="status" className="mb-5 text-sm text-base-content/75">
              {t.batches.showing(firstItem, firstItem + data.batches.length - 1, data.total)}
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

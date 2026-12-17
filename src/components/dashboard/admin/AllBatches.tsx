"use client";

import { PackageOpen, SearchX } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import BatchStatusBadge from "@/components/batch/BatchStatusBadge";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { BATCH_STATUSES } from "@/lib/batch";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";

// Every batch of every operator, in every status. The admin can look, the operator manages the batch.
const AllBatches = () => {
  const { language, t } = useLanguage();
  const { data: batches, error, isLoading, retry } = useApiData<Batch[]>("/admin/batches");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  if (isLoading) {
    return <ListSkeleton label={t.admin.allBatches.loading} rows={6} />;
  }

  if (error || !batches) {
    return (
      <ErrorState
        title={t.admin.allBatches.loadError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (batches.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title={t.admin.allBatches.noBatchesTitle}
        message={t.admin.allBatches.noBatchesText}
      />
    );
  }

  const searchText = search.trim().toLowerCase();

  const shownBatches = batches.filter((batch) => {
    const matchesStatus = !status || batch.status === status;
    const matchesSearch =
      !searchText ||
      [batch.title, batch.cropName, batch.farmName, batch.operatorName, batch.operatorEmail].some((text) => {
        return text?.toLowerCase().includes(searchText);
      });

    return matchesStatus && matchesSearch;
  });

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="batch-search" className="mb-1.5 block text-sm font-medium">
            {t.admin.allBatches.search}
          </label>
          <input
            id="batch-search"
            type="search"
            placeholder={t.admin.allBatches.searchPlaceholder}
            className="input w-full"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="batch-status" className="mb-1.5 block text-sm font-medium">
            {t.admin.allBatches.status}
          </label>
          <select
            id="batch-status"
            className="select w-full sm:w-56"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">{t.admin.allBatches.allStatuses}</option>
            {BATCH_STATUSES.map((value) => (
              <option key={value} value={value}>
{t.status.batch[value]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-base-content/75" role="status">
        {t.admin.allBatches.showing(shownBatches.length, batches.length)}
      </p>

      {shownBatches.length === 0 ? (
        <div className="mt-4">
          <EmptyState icon={SearchX} title={t.admin.allBatches.noMatchTitle} message={t.admin.allBatches.noMatchText}>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatus("");
              }}
              className="btn btn-outline"
            >
              {t.admin.allBatches.showAll}
            </button>
          </EmptyState>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-box border border-base-300" tabIndex={0} role="region" aria-label={t.admin.allBatches.batchesLabel}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">{t.admin.allBatches.batch}</th>
                <th scope="col">{t.admin.allBatches.operator}</th>
                <th scope="col">{t.admin.allBatches.district}</th>
                <th scope="col">{t.admin.allBatches.harvest}</th>
                <th scope="col" className="text-right">
                  {t.admin.allBatches.leftTotal}
                </th>
                <th scope="col" className="text-right">
                  {t.admin.allBatches.pricePerKg}
                </th>
                <th scope="col">{t.admin.allBatches.status}</th>
              </tr>
            </thead>
            <tbody>
              {shownBatches.map((batch) => (
                <tr key={batch._id} data-testid="batch-row">
                  <td className="min-w-56">
                    <Link href={`/batches/${batch._id}`} className="link-hover link font-medium">
                      {batch.title}
                    </Link>
                    <span className="block text-sm text-base-content/75">
                      {batch.cropName} · {t.common.categories[batch.category] ?? batch.category}
                    </span>
                  </td>
                  <td className="min-w-44">
                    <span className="block">{batch.farmName}</span>
                    <span className="block text-sm text-base-content/75">
                      {batch.operatorName} · {batch.operatorEmail}
                    </span>
                  </td>
                  <td>{t.common.districts[batch.district] ?? batch.district}</td>
                  <td className="whitespace-nowrap">{formatDate(batch.harvestDate, language)}</td>
                  <td className="whitespace-nowrap text-right">
                    {formatKg(batch.availableKg, language)} / {formatKg(batch.totalKg, language)}
                  </td>
                  <td className="whitespace-nowrap text-right">{formatTaka(batch.pricePerKg)}</td>
                  <td>
                    <BatchStatusBadge batch={batch} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AllBatches;

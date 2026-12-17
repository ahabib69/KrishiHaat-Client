"use client";

import { PackageOpen, SearchX } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import BatchStatusBadge from "@/components/batch/BatchStatusBadge";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { BATCH_STATUS_LABELS } from "@/lib/batch";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch, BatchStatus } from "@/types/batch";

// Every batch of every operator, in every status. The admin can look, the operator manages the batch.
const AllBatches = () => {
  const { data: batches, error, isLoading, retry } = useApiData<Batch[]>("/admin/batches");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  if (isLoading) {
    return <ListSkeleton label="Loading the batches" rows={6} />;
  }

  if (error || !batches) {
    return (
      <ErrorState
        title="We could not load the batches"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  if (batches.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title="No batches yet"
        message="Batches appear here as soon as a verified operator creates one."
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
            Search
          </label>
          <input
            id="batch-search"
            type="search"
            placeholder="Batch, crop, farm or operator"
            className="input w-full"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="batch-status" className="mb-1.5 block text-sm font-medium">
            Status
          </label>
          <select
            id="batch-status"
            className="select w-full sm:w-56"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            {(Object.keys(BATCH_STATUS_LABELS) as BatchStatus[]).map((value) => (
              <option key={value} value={value}>
                {BATCH_STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-base-content/75" role="status">
        Showing {shownBatches.length} of {batches.length} {batches.length === 1 ? "batch" : "batches"}
      </p>

      {shownBatches.length === 0 ? (
        <div className="mt-4">
          <EmptyState icon={SearchX} title="No batch matches" message="Try another word, or show all batches again.">
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatus("");
              }}
              className="btn btn-outline"
            >
              Show all batches
            </button>
          </EmptyState>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-box border border-base-300" tabIndex={0} role="region" aria-label="Batches">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Batch</th>
                <th scope="col">Operator</th>
                <th scope="col">District</th>
                <th scope="col">Harvest</th>
                <th scope="col" className="text-right">
                  Left / total
                </th>
                <th scope="col" className="text-right">
                  Price per kg
                </th>
                <th scope="col">Status</th>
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
                      {batch.cropName} · {batch.category}
                    </span>
                  </td>
                  <td className="min-w-44">
                    <span className="block">{batch.farmName}</span>
                    <span className="block text-sm text-base-content/75">
                      {batch.operatorName} · {batch.operatorEmail}
                    </span>
                  </td>
                  <td>{batch.district}</td>
                  <td className="whitespace-nowrap">{formatDate(batch.harvestDate)}</td>
                  <td className="whitespace-nowrap text-right">
                    {formatKg(batch.availableKg)} / {formatKg(batch.totalKg)}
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

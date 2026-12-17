"use client";

import { PackageOpen, SearchX, Settings2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import BatchImage from "@/components/batch/BatchImage";
import BatchStatusBadge from "@/components/batch/BatchStatusBadge";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import ConfirmModal from "@/components/shared/ConfirmModal";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { apiFetch } from "@/lib/api";
import { BATCH_STATUS_LABELS } from "@/lib/batch";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch, BatchStatus } from "@/types/batch";

// Every batch of the logged-in operator. The API finds them by the email in the token.
const MyBatches = () => {
  const { data: batches, error, isLoading, retry, refresh } = useApiData<Batch[]>("/batches/my");
  const [status, setStatus] = useState("");
  const [batchToDelete, setBatchToDelete] = useState<Batch | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!batchToDelete) {
      return;
    }

    setIsDeleting(true);

    try {
      await apiFetch(`/batches/${batchToDelete._id}`, { method: "DELETE" });
      toast.success("Batch deleted");
      refresh();
    } catch (deleteError) {
      // For example: "This batch has confirmed orders and cannot be deleted"
      toast.error(deleteError instanceof Error ? deleteError.message : "The batch could not be deleted");
    }

    setIsDeleting(false);
    setBatchToDelete(null);
  };

  if (isLoading) {
    return <ListSkeleton label="Loading your batches" rows={4} rowClassName="h-32" />;
  }

  if (error || !batches) {
    return (
      <ErrorState
        title="We could not load your batches"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  if (batches.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title="You have no batches yet"
        message="Create your first harvest batch and buyers can start to pre-order from it."
      >
        <Link href="/dashboard/operator/add-batch" className="btn btn-primary">
          Add a batch
        </Link>
      </EmptyState>
    );
  }

  const shownBatches = status ? batches.filter((batch) => batch.status === status) : batches;

  return (
    <div>
      <h2 className="sr-only">Batch list</h2>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label htmlFor="batch-status" className="mb-1.5 block text-sm font-medium">
            Show
          </label>
          <select
            id="batch-status"
            className="select w-full sm:w-56"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All batches</option>
            {(Object.keys(BATCH_STATUS_LABELS) as BatchStatus[]).map((value) => (
              <option key={value} value={value}>
                {BATCH_STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-base-content/75" role="status">
          Showing {shownBatches.length} of {batches.length} {batches.length === 1 ? "batch" : "batches"}
        </p>
      </div>

      {shownBatches.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={SearchX} title="No batches with this status" message="Choose another status to see your other batches.">
            <button type="button" onClick={() => setStatus("")} className="btn btn-outline">
              Show all batches
            </button>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 space-y-4" aria-label="Batches">
          {shownBatches.map((batch) => {
            const soldKg = batch.totalKg - batch.availableKg;

            return (
              <li
                key={batch._id}
                className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-5"
                data-testid="my-batch"
              >
                <div className="flex gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-field bg-base-200 sm:h-24 sm:w-24">
                    <BatchImage src={batch.image} alt={batch.cropName} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <BatchStatusBadge batch={batch} />
                    <h3 className="mt-2 break-words text-lg font-semibold leading-snug">{batch.title}</h3>
                    <p className="text-sm text-base-content/75">
                      {batch.cropName} · {batch.district} · Harvest {formatDate(batch.harvestDate)} ·{" "}
                      {formatTaka(batch.pricePerKg)} per kg
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="font-medium">{formatKg(soldKg)} sold</span>
                    <span className="text-base-content/75">
                      {formatKg(batch.availableKg)} of {formatKg(batch.totalKg)} left
                    </span>
                  </div>
                  <progress
                    className="progress progress-primary mt-2 h-2 w-full"
                    value={soldKg}
                    max={batch.totalKg}
                    aria-label={`${formatKg(soldKg)} of ${formatKg(batch.totalKg)} sold`}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/dashboard/operator/my-batches/${batch._id}`} className="btn btn-primary btn-sm">
                    <Settings2 className="h-4 w-4" aria-hidden="true" />
                    Manage<span className="sr-only">: {batch.title}</span>
                  </Link>
                  <Link href={`/batches/${batch._id}`} className="btn btn-outline btn-sm">
                    Public page<span className="sr-only"> of {batch.title}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setBatchToDelete(batch)}
                    className="btn btn-ghost btn-sm text-error"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Delete<span className="sr-only">: {batch.title}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmModal
        isOpen={Boolean(batchToDelete)}
        title="Delete this batch?"
        confirmLabel="Delete batch"
        isDanger
        isBusy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setBatchToDelete(null)}
      >
        <p>
          <strong>{batchToDelete?.title}</strong> will be removed from KrishiHaat. This cannot be undone.
        </p>
        <p className="mt-2">A batch that already has confirmed orders cannot be deleted.</p>
      </ConfirmModal>
    </div>
  );
};

export default MyBatches;

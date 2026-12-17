"use client";

import { PackageOpen, SearchX, Settings2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";
import BatchImage from "@/components/batch/BatchImage";
import BatchStatusBadge from "@/components/batch/BatchStatusBadge";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import ConfirmModal from "@/components/shared/ConfirmModal";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { apiFetch } from "@/lib/api";
import { BATCH_STATUSES } from "@/lib/batch";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";

// Every batch of the logged-in operator. The API finds them by the email in the token.
const MyBatches = () => {
  const { language, t } = useLanguage();
  const text = t.operator.myBatches;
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
      toast.success(text.deleted);
      refresh();
    } catch (deleteError) {
      // For example: "This batch has confirmed orders and cannot be deleted"
      toast.error(deleteError instanceof Error ? deleteError.message : text.deleteFailed);
    }

    setIsDeleting(false);
    setBatchToDelete(null);
  };

  if (isLoading) {
    return <ListSkeleton label={text.loading} rows={4} rowClassName="h-32" />;
  }

  if (error || !batches) {
    return (
      <ErrorState
        title={text.loadError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (batches.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title={text.noBatchesTitle}
        message={text.noBatchesText}
      >
        <Link href="/dashboard/operator/add-batch" className="btn btn-primary">
          {text.addBatch}
        </Link>
      </EmptyState>
    );
  }

  const shownBatches = status ? batches.filter((batch) => batch.status === status) : batches;

  return (
    <div>
      <h2 className="sr-only">{text.batchList}</h2>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label htmlFor="batch-status" className="mb-1.5 block text-sm font-medium">
            {text.show}
          </label>
          <select
            id="batch-status"
            className="select w-full sm:w-56"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">{text.allBatches}</option>
            {BATCH_STATUSES.map((value) => (
              <option key={value} value={value}>
{t.status.batch[value]}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-base-content/75" role="status">
          {text.showing(shownBatches.length, batches.length)}
        </p>
      </div>

      {shownBatches.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={SearchX} title={text.noStatusTitle} message={text.noStatusText}>
            <button type="button" onClick={() => setStatus("")} className="btn btn-outline">
              {text.showAll}
            </button>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 space-y-4" aria-label={text.batchesLabel}>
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
                      {batch.cropName} · {t.common.districts[batch.district] ?? batch.district} · {text.harvest} {formatDate(batch.harvestDate, language)} ·{" "}
                      {formatTaka(batch.pricePerKg)} {text.perKg}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="font-medium">{formatKg(soldKg, language)} {text.sold}</span>
                    <span className="text-base-content/75">
                      {text.stockLeft(formatKg(batch.availableKg, language), formatKg(batch.totalKg, language))}
                    </span>
                  </div>
                  <progress
                    className="progress progress-primary mt-2 h-2 w-full"
                    value={soldKg}
                    max={batch.totalKg}
                    aria-label={text.progress(formatKg(soldKg, language), formatKg(batch.totalKg, language))}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/dashboard/operator/my-batches/${batch._id}`} className="btn btn-primary btn-sm">
                    <Settings2 className="h-4 w-4" aria-hidden="true" />
                    {text.manage}<span className="sr-only">: {batch.title}</span>
                  </Link>
                  <Link href={`/batches/${batch._id}`} className="btn btn-outline btn-sm">
                    {text.publicPage}<span className="sr-only">{text.publicPageOf(batch.title)}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setBatchToDelete(batch)}
                    className="btn btn-ghost btn-sm text-error"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    {text.delete}<span className="sr-only">: {batch.title}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmModal
        isOpen={Boolean(batchToDelete)}
        title={text.deleteTitle}
        confirmLabel={text.deleteConfirm}
        isDanger
        isBusy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setBatchToDelete(null)}
      >
        <p>
          <strong>{batchToDelete?.title}</strong> {text.deleteText}
        </p>
        <p className="mt-2">{text.deleteOrdersNote}</p>
      </ConfirmModal>
    </div>
  );
};

export default MyBatches;

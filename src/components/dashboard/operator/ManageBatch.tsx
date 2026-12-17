"use client";

import { ArrowLeft, Ban, CircleCheckBig, Inbox, Lock, Pencil, SearchX, Trash2, Truck } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
import type { Batch } from "@/types/batch";
import type { Order } from "@/types/order";
import BatchForm from "./BatchForm";
import BatchOrdersTable from "./BatchOrdersTable";

// The three status changes the API allows (open -> dispatched, open -> cancelled,
// dispatched -> delivered), and deleting
type BatchAction = "dispatched" | "delivered" | "cancelled" | "delete";

const actionTexts: Record<BatchAction, { title: string; text: string; confirmLabel: string; done: string }> = {
  dispatched: {
    title: "Mark this batch as dispatched?",
    text: "Ordering closes for this batch and its confirmed orders are marked as dispatched. After this the batch cannot be edited or opened again.",
    confirmLabel: "Mark as dispatched",
    done: "Batch marked as dispatched",
  },
  delivered: {
    title: "Mark this batch as delivered?",
    text: "The dispatched orders of this batch are marked as delivered. This is the last status of a batch and cannot be changed.",
    confirmLabel: "Mark as delivered",
    done: "Batch marked as delivered",
  },
  cancelled: {
    title: "Cancel this batch?",
    text: "Ordering closes and every confirmed order is cancelled and marked “refund pending”. KrishiHaat does not send the money back by itself: the refunds have to be arranged with the buyers. A cancelled batch cannot be opened again.",
    confirmLabel: "Cancel batch",
    done: "Batch cancelled",
  },
  delete: {
    title: "Delete this batch?",
    text: "The batch is removed from KrishiHaat and this cannot be undone. A batch that already has confirmed orders cannot be deleted.",
    confirmLabel: "Delete batch",
    done: "Batch deleted",
  },
};

// One batch of the operator: its numbers, its paid orders, and everything the operator may do with it.
// The buttons only ask. The API checks the owner and the allowed status changes for every request.
const ManageBatch = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const batchPath = `/batches/${encodeURIComponent(id)}`;

  const batchRequest = useApiData<Batch>(batchPath);
  // This route answers 403 when the batch belongs to another operator
  const ordersRequest = useApiData<Order[]>(`${batchPath}/orders`);

  const [isEditing, setIsEditing] = useState(false);
  const [action, setAction] = useState<BatchAction | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const handleConfirm = async () => {
    if (!action) {
      return;
    }

    setIsBusy(true);

    try {
      if (action === "delete") {
        await apiFetch(batchPath, { method: "DELETE" });
        toast.success(actionTexts.delete.done);
        router.push("/dashboard/operator/my-batches");
        return;
      }

      await apiFetch(`${batchPath}/status`, { method: "PATCH", body: JSON.stringify({ status: action }) });
      toast.success(actionTexts[action].done);
      setIsEditing(false);
      batchRequest.refresh();
      ordersRequest.refresh();
    } catch (error) {
      // For example: "This batch has confirmed orders and cannot be deleted"
      toast.error(error instanceof Error ? error.message : "That did not work. Please try again.");
    }

    setIsBusy(false);
    setAction(null);
  };

  const backLink = (
    <Link href="/dashboard/operator/my-batches" className="btn btn-ghost btn-sm -ml-3">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      All my batches
    </Link>
  );

  if (batchRequest.isLoading || ordersRequest.isLoading) {
    return <ListSkeleton label="Loading the batch" rows={4} rowClassName="h-28" />;
  }

  const error = batchRequest.error ?? ordersRequest.error;

  // 404: no batch has this ID. 400: the ID in the address is not a real ID.
  if (error?.status === 404 || error?.status === 400) {
    return (
      <EmptyState
        icon={SearchX}
        title="Batch not found"
        message="This batch does not exist. It may have been deleted, or the link is wrong."
      >
        {backLink}
      </EmptyState>
    );
  }

  if (error?.status === 403) {
    return (
      <EmptyState
        icon={Lock}
        title="This is not your batch"
        message="You can only manage the batches you created yourself."
      >
        {backLink}
      </EmptyState>
    );
  }

  if (error || !batchRequest.data || !ordersRequest.data) {
    return (
      <ErrorState
        title="We could not load this batch"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={() => {
          batchRequest.retry();
          ordersRequest.retry();
        }}
      />
    );
  }

  const batch = batchRequest.data;
  const orders = ordersRequest.data;
  const soldKg = batch.totalKg - batch.availableKg;

  const facts = [
    { label: "Crop", value: `${batch.cropName} (${batch.category})` },
    { label: "District", value: batch.district },
    { label: "Harvest date", value: formatDate(batch.harvestDate) },
    { label: "Price per kg", value: formatTaka(batch.pricePerKg) },
    { label: "Minimum order", value: formatKg(batch.minOrderKg) },
    { label: "Delivery charge", value: `${formatTaka(batch.deliveryCharge)} per order` },
    { label: "Total quantity", value: formatKg(batch.totalKg) },
    { label: "Sold", value: formatKg(soldKg) },
    { label: "Left", value: formatKg(batch.availableKg) },
  ];

  return (
    <div>
      {backLink}

      <section className="mt-4 rounded-box border border-base-300 bg-base-100 p-5 sm:p-6" aria-labelledby="batch-title">
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-field bg-base-200 sm:w-48">
            <BatchImage src={batch.image} alt={batch.cropName} isLazy={false} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <BatchStatusBadge batch={batch} />
              <span className="text-sm text-base-content/75" data-testid="batch-status">
                Status: {BATCH_STATUS_LABELS[batch.status]}
              </span>
            </div>
            <h2 id="batch-title" className="mt-2 break-words text-2xl font-semibold leading-snug">
              {batch.title}
            </h2>
            <p className="mt-2 whitespace-pre-line break-words text-base-content/80">{batch.description}</p>
            <Link href={`/batches/${batch._id}`} className="link link-primary mt-3 inline-block text-sm font-medium">
              See the public page of this batch
            </Link>
          </div>
        </div>

        <dl className="mt-5 grid gap-x-6 border-t border-base-300 pt-2 sm:grid-cols-2 xl:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="flex justify-between gap-4 border-b border-base-300 py-2.5">
              <dt className="text-base-content/75">{fact.label}</dt>
              <dd className="break-words text-right font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-6 rounded-box border border-base-300 bg-base-100 p-5 sm:p-6" aria-labelledby="batch-actions">
        <h2 id="batch-actions" className="text-xl font-semibold">
          Manage this batch
        </h2>

        {batch.status === "open" && (
          <p className="mt-1 text-base-content/75">
            An open batch can be edited, dispatched or cancelled. Mark it as dispatched when the harvest leaves the farm.
          </p>
        )}
        {batch.status === "dispatched" && (
          <p className="mt-1 text-base-content/75">
            This batch is on the way to its buyers. Mark it as delivered when the orders have arrived.
          </p>
        )}
        {(batch.status === "delivered" || batch.status === "cancelled") && (
          <p className="mt-1 text-base-content/75">
            This batch is {batch.status}, which is a final status. Nothing more can be changed.
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {batch.status === "open" && (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                aria-expanded={isEditing}
                className="btn btn-outline btn-sm"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                {isEditing ? "Close the edit form" : "Edit batch"}
              </button>
              <button type="button" onClick={() => setAction("dispatched")} className="btn btn-primary btn-sm">
                <Truck className="h-4 w-4" aria-hidden="true" />
                Mark as dispatched
              </button>
              <button type="button" onClick={() => setAction("cancelled")} className="btn btn-outline btn-error btn-sm">
                <Ban className="h-4 w-4" aria-hidden="true" />
                Cancel batch
              </button>
            </>
          )}

          {batch.status === "dispatched" && (
            <button type="button" onClick={() => setAction("delivered")} className="btn btn-primary btn-sm">
              <CircleCheckBig className="h-4 w-4" aria-hidden="true" />
              Mark as delivered
            </button>
          )}

          <button type="button" onClick={() => setAction("delete")} className="btn btn-ghost btn-sm text-error">
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete batch
          </button>
        </div>

        {isEditing && batch.status === "open" && (
          <div className="mt-6 border-t border-base-300 pt-6">
            <h3 className="text-lg font-semibold">Edit batch</h3>
            <p className="mb-5 mt-1 text-sm text-base-content/75">
              The crop of a batch cannot be changed. Orders that are already paid keep the price they were placed at.
            </p>
            <BatchForm
              batch={batch}
              onCancel={() => setIsEditing(false)}
              onSaved={() => {
                setIsEditing(false);
                batchRequest.refresh();
              }}
            />
          </div>
        )}
      </section>

      <section className="mt-6" aria-labelledby="batch-orders">
        <h2 id="batch-orders" className="text-xl font-semibold">
          Paid orders ({orders.length})
        </h2>
        <p className="mt-1 text-base-content/75">
          Orders whose payment was verified. Orders that were never paid are not listed.
        </p>
        <div className="mt-4">
          {orders.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title="No paid orders yet"
              message="When a buyer pays for a pre-order from this batch, it appears here with the delivery address."
            />
          ) : (
            <BatchOrdersTable orders={orders} />
          )}
        </div>
      </section>

      <ConfirmModal
        isOpen={Boolean(action)}
        title={action ? actionTexts[action].title : ""}
        confirmLabel={action ? actionTexts[action].confirmLabel : ""}
        isDanger={action === "cancelled" || action === "delete"}
        isBusy={isBusy}
        onConfirm={handleConfirm}
        onCancel={() => setAction(null)}
      >
        <p className="font-medium text-base-content">{batch.title}</p>
        <p className="mt-2">{action ? actionTexts[action].text : ""}</p>
      </ConfirmModal>
    </div>
  );
};

export default ManageBatch;

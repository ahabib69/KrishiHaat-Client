"use client";

import { ArrowLeft, Ban, CircleCheckBig, Inbox, Lock, Pencil, SearchX, Trash2, Truck } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";
import type { Order } from "@/types/order";
import BatchForm from "./BatchForm";
import BatchOrdersTable from "./BatchOrdersTable";

// The three status changes the API allows (open -> dispatched, open -> cancelled,
// dispatched -> delivered), and deleting
type BatchAction = "dispatched" | "delivered" | "cancelled" | "delete";

// One batch of the operator: its numbers, its paid orders, and everything the operator may do with it.
// The buttons only ask. The API checks the owner and the allowed status changes for every request.
const ManageBatch = () => {
  const router = useRouter();
  const { language, t } = useLanguage();
  const text = t.operator.manage;
  const actionTexts = text.actions;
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
      toast.error(error instanceof Error ? error.message : text.apiFallback);
    }

    setIsBusy(false);
    setAction(null);
  };

  const backLink = (
    <Link href="/dashboard/operator/my-batches" className="btn btn-ghost btn-sm -ml-3">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {text.back}
    </Link>
  );

  if (batchRequest.isLoading || ordersRequest.isLoading) {
    return <ListSkeleton label={text.loading} rows={4} rowClassName="h-28" />;
  }

  const error = batchRequest.error ?? ordersRequest.error;

  // 404: no batch has this ID. 400: the ID in the address is not a real ID.
  if (error?.status === 404 || error?.status === 400) {
    return (
      <EmptyState
        icon={SearchX}
        title={text.notFoundTitle}
        message={text.notFoundText}
      >
        {backLink}
      </EmptyState>
    );
  }

  if (error?.status === 403) {
    return (
      <EmptyState
        icon={Lock}
        title={text.notYoursTitle}
        message={text.notYoursText}
      >
        {backLink}
      </EmptyState>
    );
  }

  if (error || !batchRequest.data || !ordersRequest.data) {
    return (
      <ErrorState
        title={text.loadError}
        message={error?.message ?? t.common.genericError}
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
    { label: text.facts.crop, value: `${batch.cropName} (${t.common.categories[batch.category] ?? batch.category})` },
    { label: text.facts.district, value: t.common.districts[batch.district] ?? batch.district },
    { label: text.facts.harvestDate, value: formatDate(batch.harvestDate, language) },
    { label: text.facts.pricePerKg, value: formatTaka(batch.pricePerKg) },
    { label: text.facts.minOrder, value: formatKg(batch.minOrderKg, language) },
    { label: text.facts.deliveryCharge, value: `${formatTaka(batch.deliveryCharge)} ${text.facts.perOrder}` },
    { label: text.facts.totalQuantity, value: formatKg(batch.totalKg, language) },
    { label: text.facts.sold, value: formatKg(soldKg, language) },
    { label: text.facts.left, value: formatKg(batch.availableKg, language) },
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
                {text.statusPrefix} {t.status.batch[batch.status]}
              </span>
            </div>
            <h2 id="batch-title" className="mt-2 break-words text-2xl font-semibold leading-snug">
              {batch.title}
            </h2>
            <p className="mt-2 whitespace-pre-line break-words text-base-content/80">{batch.description}</p>
            <Link href={`/batches/${batch._id}`} className="link link-primary mt-3 inline-block text-sm font-medium">
              {text.publicPage}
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
          {text.title}
        </h2>

        {batch.status === "open" && (
          <p className="mt-1 text-base-content/75">
            {text.openHint}
          </p>
        )}
        {batch.status === "dispatched" && (
          <p className="mt-1 text-base-content/75">
            {text.dispatchedHint}
          </p>
        )}
        {(batch.status === "delivered" || batch.status === "cancelled") && (
          <p className="mt-1 text-base-content/75">
            {text.finalHint(batch.status)}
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
                {isEditing ? text.closeEdit : text.edit}
              </button>
              <button type="button" onClick={() => setAction("dispatched")} className="btn btn-primary btn-sm">
                <Truck className="h-4 w-4" aria-hidden="true" />
                {text.markDispatched}
              </button>
              <button type="button" onClick={() => setAction("cancelled")} className="btn btn-outline btn-error btn-sm">
                <Ban className="h-4 w-4" aria-hidden="true" />
                {text.cancelBatch}
              </button>
            </>
          )}

          {batch.status === "dispatched" && (
            <button type="button" onClick={() => setAction("delivered")} className="btn btn-primary btn-sm">
              <CircleCheckBig className="h-4 w-4" aria-hidden="true" />
              {text.markDelivered}
            </button>
          )}

          <button type="button" onClick={() => setAction("delete")} className="btn btn-ghost btn-sm text-error">
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            {text.deleteBatch}
          </button>
        </div>

        {isEditing && batch.status === "open" && (
          <div className="mt-6 border-t border-base-300 pt-6">
            <h3 className="text-lg font-semibold">{text.editTitle}</h3>
            <p className="mb-5 mt-1 text-sm text-base-content/75">
              {text.editNote}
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
          {text.paidOrders(orders.length)}
        </h2>
        <p className="mt-1 text-base-content/75">
          {text.paidOrdersNote}
        </p>
        <div className="mt-4">
          {orders.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title={text.noPaidOrdersTitle}
              message={text.noPaidOrdersText}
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

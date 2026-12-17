"use client";

import { ChevronRight, SearchX } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { usePublicData } from "@/hooks/usePublicData";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";
import BatchDetailsSkeleton from "./BatchDetailsSkeleton";
import BatchImage from "./BatchImage";
import BatchStatusBadge from "./BatchStatusBadge";
import OrderPanel from "./OrderPanel";

const statusLabels: Record<Batch["status"], string> = {
  open: "Open",
  dispatched: "Dispatched",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

// Everything about one batch, with the order panel next to it
const BatchDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data, error, isLoading, retry, refresh } = usePublicData<{ data: Batch }>(
    `/batches/${encodeURIComponent(id)}`,
  );

  if (isLoading) {
    return <BatchDetailsSkeleton />;
  }

  if (error || !data) {
    // 404: no batch has this ID. 400: the ID in the address is not a real ID.
    if (error?.status === 404 || error?.status === 400) {
      return (
        <EmptyState
          icon={SearchX}
          title="Batch not found"
          message="This batch does not exist or the link is wrong. It may have been removed by its operator."
        >
          <Link href="/batches" className="btn btn-primary">
            Browse all batches
          </Link>
        </EmptyState>
      );
    }

    return (
      <ErrorState
        title="We could not load this batch"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  const batch = data.data;
  const reservedKg = batch.totalKg - batch.availableKg;

  const facts = [
    { label: "Crop", value: batch.cropName },
    { label: "Category", value: batch.category },
    { label: "Farm / group", value: batch.farmName },
    { label: "Operator", value: batch.operatorName },
    { label: "District", value: batch.district },
    { label: "Harvest date", value: formatDate(batch.harvestDate) },
    { label: "Price per kg", value: formatTaka(batch.pricePerKg) },
    { label: "Minimum order", value: formatKg(batch.minOrderKg) },
    { label: "Available stock", value: `${formatKg(batch.availableKg)} of ${formatKg(batch.totalKg)}` },
    { label: "Delivery charge", value: `${formatTaka(batch.deliveryCharge)} per order` },
    { label: "Batch status", value: statusLabels[batch.status] ?? batch.status },
  ];

  return (
    <article>
      <title>{`${batch.title} | KrishiHaat`}</title>

      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-base-content/75">
          <li>
            <Link href="/" className="rounded-field hover:text-primary hover:underline">
              Home
            </Link>
          </li>
          <li className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href="/batches" className="rounded-field hover:text-primary hover:underline">
              Batches
            </Link>
          </li>
          <li className="flex min-w-0 items-center gap-1" aria-current="page">
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate font-medium text-base-content">{batch.title}</span>
          </li>
        </ol>
      </nav>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-outline font-medium">{batch.category}</span>
          <BatchStatusBadge batch={batch} />
        </div>
        <h1 className="mt-3 break-words text-3xl font-semibold leading-tight sm:text-4xl">{batch.title}</h1>
        <p className="mt-2 text-lg text-base-content/75">
          {batch.cropName} from {batch.farmName}, {batch.district}
        </p>
      </header>

      {/* On a phone the order panel comes right after the photo. On a wide screen it stays in the right column. */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-10">
        <div className="aspect-[4/3] min-w-0 overflow-hidden rounded-box border border-base-300 bg-base-200">
          <BatchImage src={batch.image} alt={`${batch.cropName}: ${batch.title}`} isLazy={false} />
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-stretch">
          <OrderPanel batch={batch} onStockChange={refresh} />
        </div>

        <div className="min-w-0">
          <section>
            <h2 className="text-2xl font-semibold">About this batch</h2>
            <p className="mt-3 whitespace-pre-line break-words leading-relaxed text-base-content/85">
              {batch.description}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-semibold">Batch details</h2>
            <dl className="mt-4 grid gap-x-6 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-4 border-b border-base-300 py-3">
                  <dt className="text-base-content/75">{fact.label}</dt>
                  <dd className="break-words text-right font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {batch.totalKg > 0 && (
              <div className="mt-6">
                <div className="flex justify-between text-sm">
                  <span id="stock-label" className="font-medium">
                    {formatKg(reservedKg)} reserved
                  </span>
                  <span className="text-base-content/75">{formatKg(batch.availableKg)} left</span>
                </div>
                <progress
                  className="progress progress-primary mt-2 h-3 w-full"
                  value={reservedKg}
                  max={batch.totalKg}
                  aria-labelledby="stock-label"
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </article>
  );
};

export default BatchDetails;

"use client";

import { ChevronRight, SearchX } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useLanguage } from "@/hooks/useLanguage";
import { usePublicData } from "@/hooks/usePublicData";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";
import BatchDetailsSkeleton from "./BatchDetailsSkeleton";
import BatchImage from "./BatchImage";
import BatchStatusBadge from "./BatchStatusBadge";
import OrderPanel from "./OrderPanel";

// Everything about one batch, with the order panel next to it
const BatchDetails = () => {
  const { language, t } = useLanguage();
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
          title={t.batches.notFoundTitle}
          message={t.batches.notFoundText}
        >
          <Link href="/batches" className="btn btn-primary">
            {t.batches.browseAll}
          </Link>
        </EmptyState>
      );
    }

    return (
      <ErrorState
        title={t.batches.loadOneError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  const batch = data.data;
  const reservedKg = batch.totalKg - batch.availableKg;

  const category = t.common.categories[batch.category] ?? batch.category;
  const district = t.common.districts[batch.district] ?? batch.district;
  const labels = t.batches.facts;

  const facts = [
    { label: labels.crop, value: batch.cropName },
    { label: labels.category, value: category },
    { label: labels.farm, value: batch.farmName },
    { label: labels.operator, value: batch.operatorName },
    { label: labels.district, value: district },
    { label: labels.harvestDate, value: formatDate(batch.harvestDate, language) },
    { label: labels.pricePerKg, value: formatTaka(batch.pricePerKg) },
    { label: labels.minOrder, value: formatKg(batch.minOrderKg, language) },
    {
      label: labels.availableStock,
      value: t.batches.stockOf(formatKg(batch.availableKg, language), formatKg(batch.totalKg, language)),
    },
    { label: labels.deliveryCharge, value: t.batches.perOrder(formatTaka(batch.deliveryCharge)) },
    { label: labels.batchStatus, value: t.status.batch[batch.status] ?? batch.status },
  ];

  return (
    <article>
      <title>{`${batch.title} | KrishiHaat`}</title>

      <nav aria-label={t.batches.breadcrumb}>
        <ol className="flex flex-wrap items-center gap-1 text-sm text-base-content/75">
          <li>
            <Link href="/" className="rounded-field hover:text-primary hover:underline">
              {t.batches.home}
            </Link>
          </li>
          <li className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href="/batches" className="rounded-field hover:text-primary hover:underline">
              {t.batches.batchesCrumb}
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
          <span className="badge badge-outline font-medium">{category}</span>
          <BatchStatusBadge batch={batch} />
        </div>
        <h1 className="mt-3 break-words text-3xl font-semibold leading-tight sm:text-4xl">{batch.title}</h1>
        <p className="mt-2 text-lg text-base-content/75">
          {t.batches.fromFarm(batch.cropName, batch.farmName, district)}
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
            <h2 className="text-2xl font-semibold">{t.batches.aboutBatch}</h2>
            <p className="mt-3 whitespace-pre-line break-words leading-relaxed text-base-content/85">
              {batch.description}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-semibold">{t.batches.batchDetails}</h2>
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
                    {t.batches.reserved(formatKg(reservedKg, language))}
                  </span>
                  <span className="text-base-content/75">{t.batches.left(formatKg(batch.availableKg, language))}</span>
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

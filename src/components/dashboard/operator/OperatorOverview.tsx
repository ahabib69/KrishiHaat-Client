"use client";

import { BarChart3, PackageOpen, Store, Wallet, Weight } from "lucide-react";
import Link from "next/link";
import StatCard, { StatCardsSkeleton } from "@/components/dashboard/StatCard";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { useLanguage } from "@/hooks/useLanguage";
import { formatKg, formatTaka } from "@/lib/format";
import type { OperatorStats } from "@/types/stats";
import SalesByBatchChart from "./SalesByBatchChart";

// The operator's numbers. The server counts them from this operator's own batches and paid orders.
const OperatorOverview = () => {
  const { language, t } = useLanguage();
  const text = t.operator.overview;
  const { data: stats, error, isLoading, retry } = useApiData<OperatorStats>("/operator/stats");

  if (isLoading) {
    return <StatCardsSkeleton count={4} />;
  }

  if (error || !stats) {
    return (
      <ErrorState
        title={text.loadError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="space-y-8">
      <section aria-labelledby="operator-numbers">
        <h2 id="operator-numbers" className="sr-only">
          {text.numbers}
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={PackageOpen} label={text.totalBatches} value={String(stats.totalBatches)} />
          <StatCard icon={Store} label={text.openBatches} value={String(stats.openBatches)} hint={text.openHint} />
          <StatCard icon={Weight} label={text.kgSold} value={formatKg(stats.kgSold, language)} hint={text.paidOnly} />
          <StatCard icon={Wallet} label={text.revenue} value={formatTaka(stats.revenue)} hint={text.deliveryIncluded} />
        </dl>
      </section>

      <section aria-labelledby="sales-by-batch">
        <h2 id="sales-by-batch" className="text-2xl font-semibold">
          {text.bestSelling}
        </h2>
        <p className="mt-1 text-base-content/75">{text.bestSellingText}</p>

        <div className="mt-4">
          {stats.salesByBatch.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title={text.noSalesTitle}
              message={text.noSalesText}
            >
              <Link href="/dashboard/operator/my-batches" className="btn btn-outline">
                {text.seeBatches}
              </Link>
            </EmptyState>
          ) : (
            <div className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
              <SalesByBatchChart sales={stats.salesByBatch} />

              <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={text.chartLabel}>
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th scope="col">{text.batch}</th>
                      <th scope="col" className="text-right">
                        {text.sold}
                      </th>
                      <th scope="col" className="text-right">
                        {text.revenue}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.salesByBatch.map((sale) => (
                      <tr key={sale.batchId} data-testid="sales-row">
                        <td className="min-w-40">
                          <Link
                            href={`/dashboard/operator/my-batches/${sale.batchId}`}
                            className="link-hover link font-medium"
                          >
                            {sale.title}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap text-right">{formatKg(sale.kgSold, language)}</td>
                        <td className="whitespace-nowrap text-right font-medium">{formatTaka(sale.revenue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OperatorOverview;

"use client";

import { BarChart3, PackageOpen, Store, Wallet, Weight } from "lucide-react";
import Link from "next/link";
import StatCard, { StatCardsSkeleton } from "@/components/dashboard/StatCard";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { formatKg, formatTaka } from "@/lib/format";
import type { OperatorStats } from "@/types/stats";
import SalesByBatchChart from "./SalesByBatchChart";

// The operator's numbers. The server counts them from this operator's own batches and paid orders.
const OperatorOverview = () => {
  const { data: stats, error, isLoading, retry } = useApiData<OperatorStats>("/operator/stats");

  if (isLoading) {
    return <StatCardsSkeleton count={4} />;
  }

  if (error || !stats) {
    return (
      <ErrorState
        title="We could not load your numbers"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="space-y-8">
      <section aria-labelledby="operator-numbers">
        <h2 id="operator-numbers" className="sr-only">
          Your numbers
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={PackageOpen} label="Total batches" value={String(stats.totalBatches)} />
          <StatCard icon={Store} label="Open batches" value={String(stats.openBatches)} hint="Buyers can order from these" />
          <StatCard icon={Weight} label="Kilograms sold" value={formatKg(stats.kgSold)} hint="Paid orders only" />
          <StatCard icon={Wallet} label="Revenue" value={formatTaka(stats.revenue)} hint="Delivery charges included" />
        </dl>
      </section>

      <section aria-labelledby="sales-by-batch">
        <h2 id="sales-by-batch" className="text-2xl font-semibold">
          Best-selling batches
        </h2>
        <p className="mt-1 text-base-content/75">Your five batches with the most revenue from paid orders.</p>

        <div className="mt-4">
          {stats.salesByBatch.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title="No sales yet"
              message="The chart appears after the first buyer pays for a pre-order from one of your batches."
            >
              <Link href="/dashboard/operator/my-batches" className="btn btn-outline">
                See my batches
              </Link>
            </EmptyState>
          ) : (
            <div className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
              <SalesByBatchChart sales={stats.salesByBatch} />

              <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Best-selling batches as a table">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th scope="col">Batch</th>
                      <th scope="col" className="text-right">
                        Sold
                      </th>
                      <th scope="col" className="text-right">
                        Revenue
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
                        <td className="whitespace-nowrap text-right">{formatKg(sale.kgSold)}</td>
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

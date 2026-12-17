"use client";

import { BadgeCheck, Clock, PackageCheck, PackageOpen, Tractor, Users, Wallet, Weight } from "lucide-react";
import Link from "next/link";
import StatCard, { StatCardsSkeleton } from "@/components/dashboard/StatCard";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { BATCH_STATUS_LABELS } from "@/lib/batch";
import { formatKg, formatTaka } from "@/lib/format";
import type { AdminStats } from "@/types/stats";
import BatchStatusChart from "./BatchStatusChart";
import RevenueByCategoryChart from "./RevenueByCategoryChart";

// The numbers of the whole marketplace. All of them are counted by MongoDB on the server
// (GET /api/admin/stats); this page only shows them.
const AdminOverview = () => {
  const { data: stats, error, isLoading, retry } = useApiData<AdminStats>("/admin/stats");

  if (isLoading) {
    return <StatCardsSkeleton count={7} />;
  }

  if (error || !stats) {
    return (
      <ErrorState
        title="We could not load the numbers"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="space-y-8">
      {stats.pendingOperators > 0 && (
        <div role="status" className="alert alert-warning">
          <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            {stats.pendingOperators === 1
              ? "1 operator is waiting for verification."
              : `${stats.pendingOperators} operators are waiting for verification.`}{" "}
            <Link href="/dashboard/admin/users" className="link font-semibold">
              Review operators
            </Link>
          </span>
        </div>
      )}

      <section aria-labelledby="admin-numbers">
        <h2 id="admin-numbers" className="sr-only">
          Marketplace numbers
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Users} label="Accounts" value={String(stats.totalUsers)} hint="Buyers, operators and admins" />
          <StatCard icon={Tractor} label="Operators" value={String(stats.totalOperators)} />
          <StatCard icon={BadgeCheck} label="Waiting for verification" value={String(stats.pendingOperators)} />
          <StatCard icon={PackageOpen} label="Batches" value={String(stats.totalBatches)} />
          <StatCard icon={PackageCheck} label="Paid orders" value={String(stats.paidOrders)} />
          <StatCard icon={Weight} label="Kilograms sold" value={formatKg(stats.totalKgSold)} hint="Paid orders only" />
          <StatCard
            icon={Wallet}
            label="Revenue"
            value={formatTaka(stats.totalRevenue)}
            hint="Paid orders, delivery included"
          />
        </dl>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-4 sm:p-6" aria-labelledby="revenue-chart">
          <h2 id="revenue-chart" className="text-xl font-semibold">
            Revenue by crop category
          </h2>
          <p className="mt-1 text-sm text-base-content/75">From paid orders. Orders waiting for a refund are not counted.</p>

          <div className="mt-4">
            <RevenueByCategoryChart categories={stats.revenueByCategory} />
          </div>

          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue by crop category as a table">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col" className="text-right">
                    Sold
                  </th>
                  <th scope="col" className="text-right">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody>
                {stats.revenueByCategory.map((row) => (
                  <tr key={row.category} data-testid="category-row">
                    <td>{row.category}</td>
                    <td className="whitespace-nowrap text-right">{formatKg(row.kgSold)}</td>
                    <td className="whitespace-nowrap text-right font-medium">{formatTaka(row.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-4 sm:p-6" aria-labelledby="status-chart">
          <h2 id="status-chart" className="text-xl font-semibold">
            Batches by status
          </h2>
          <p className="mt-1 text-sm text-base-content/75">Every batch on KrishiHaat, grouped by its status.</p>

          <div className="mt-4">
            <BatchStatusChart statuses={stats.batchesByStatus} />
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3">
            {stats.batchesByStatus.map((row) => (
              <div key={row.status} className="rounded-field bg-base-200 px-3 py-2" data-testid="status-row">
                <dt className="text-sm text-base-content/75">{BATCH_STATUS_LABELS[row.status] ?? row.status}</dt>
                <dd className="text-lg font-semibold">{row.count}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
};

export default AdminOverview;

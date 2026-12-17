"use client";

import { BadgeCheck, Clock, PackageCheck, PackageOpen, Tractor, Users, Wallet, Weight } from "lucide-react";
import Link from "next/link";
import StatCard, { StatCardsSkeleton } from "@/components/dashboard/StatCard";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { useLanguage } from "@/hooks/useLanguage";
import { formatKg, formatTaka } from "@/lib/format";
import type { AdminStats } from "@/types/stats";
import BatchStatusChart from "./BatchStatusChart";
import RevenueByCategoryChart from "./RevenueByCategoryChart";

// The numbers of the whole marketplace. All of them are counted by MongoDB on the server
// (GET /api/admin/stats); this page only shows them.
const AdminOverview = () => {
  const { language, t } = useLanguage();
  const { data: stats, error, isLoading, retry } = useApiData<AdminStats>("/admin/stats");

  if (isLoading) {
    return <StatCardsSkeleton count={7} />;
  }

  if (error || !stats) {
    return (
      <ErrorState
        title={t.admin.overview.loadError}
        message={error?.message ?? t.common.genericError}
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
            {t.admin.overview.pendingOperators(stats.pendingOperators)}{" "}
            <Link href="/dashboard/admin/users" className="link font-semibold">
              {t.admin.overview.reviewOperators}
            </Link>
          </span>
        </div>
      )}

      <section aria-labelledby="admin-numbers">
        <h2 id="admin-numbers" className="sr-only">
          {t.admin.overview.marketplaceNumbers}
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Users} label={t.admin.overview.accounts} value={String(stats.totalUsers)} hint={t.admin.overview.accountsHint} />
          <StatCard icon={Tractor} label={t.admin.overview.operators} value={String(stats.totalOperators)} />
          <StatCard icon={BadgeCheck} label={t.admin.overview.waitingVerification} value={String(stats.pendingOperators)} />
          <StatCard icon={PackageOpen} label={t.admin.overview.batches} value={String(stats.totalBatches)} />
          <StatCard icon={PackageCheck} label={t.admin.overview.paidOrders} value={String(stats.paidOrders)} />
          <StatCard icon={Weight} label={t.admin.overview.kgSold} value={formatKg(stats.totalKgSold, language)} hint={t.admin.overview.paidOnly} />
          <StatCard
            icon={Wallet}
            label={t.admin.overview.revenue}
            value={formatTaka(stats.totalRevenue)}
            hint={t.admin.overview.deliveryIncluded}
          />
        </dl>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-4 sm:p-6" aria-labelledby="revenue-chart">
          <h2 id="revenue-chart" className="text-xl font-semibold">
            {t.admin.overview.revenueByCategory}
          </h2>
          <p className="mt-1 text-sm text-base-content/75">{t.admin.overview.revenueNote}</p>

          <div className="mt-4">
            <RevenueByCategoryChart categories={stats.revenueByCategory} />
          </div>

          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={t.admin.overview.revenueTable}>
            <table className="table table-sm">
              <thead>
                <tr>
                  <th scope="col">{t.admin.overview.category}</th>
                  <th scope="col" className="text-right">
                    {t.admin.overview.sold}
                  </th>
                  <th scope="col" className="text-right">
                    {t.admin.overview.revenue}
                  </th>
                </tr>
              </thead>
              <tbody>
                {stats.revenueByCategory.map((row) => (
                  <tr key={row.category} data-testid="category-row">
                    <td>{t.common.categories[row.category] ?? row.category}</td>
                    <td className="whitespace-nowrap text-right">{formatKg(row.kgSold, language)}</td>
                    <td className="whitespace-nowrap text-right font-medium">{formatTaka(row.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-4 sm:p-6" aria-labelledby="status-chart">
          <h2 id="status-chart" className="text-xl font-semibold">
            {t.admin.overview.batchesByStatus}
          </h2>
          <p className="mt-1 text-sm text-base-content/75">{t.admin.overview.batchStatusNote}</p>

          <div className="mt-4">
            <BatchStatusChart statuses={stats.batchesByStatus} />
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3">
            {stats.batchesByStatus.map((row) => (
              <div key={row.status} className="rounded-field bg-base-200 px-3 py-2" data-testid="status-row">
                <dt className="text-sm text-base-content/75">{t.status.batch[row.status] ?? row.status}</dt>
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

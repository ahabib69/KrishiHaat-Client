"use client";

import { CircleAlert, PackageCheck, ShoppingBasket, Truck, Wallet, Weight } from "lucide-react";
import Link from "next/link";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import StatCard, { StatCardsSkeleton } from "@/components/dashboard/StatCard";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { formatKg, formatTaka } from "@/lib/format";
import type { Order } from "@/types/order";
import type { UserStats } from "@/types/stats";
import OrderCard from "./OrderCard";

const RECENT_ORDERS = 3;

// The buyer's numbers (counted by the server from the buyer's own orders) and the newest orders
const BuyerOverview = () => {
  const stats = useApiData<UserStats>("/user/stats");
  const orders = useApiData<Order[]>("/orders/my");

  return (
    <div className="space-y-8">
      <section aria-labelledby="buyer-numbers">
        <h2 id="buyer-numbers" className="sr-only">
          Your numbers
        </h2>

        {stats.isLoading && <StatCardsSkeleton count={4} />}

        {stats.error && (
          <ErrorState title="We could not load your numbers" message={stats.error.message} onRetry={stats.retry} />
        )}

        {stats.data && (
          <>
            <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard icon={PackageCheck} label="Paid orders" value={String(stats.data.paidOrders)} />
              <StatCard icon={Weight} label="Kilograms ordered" value={formatKg(stats.data.kgOrdered)} />
              <StatCard
                icon={Wallet}
                label="Total spent"
                value={formatTaka(stats.data.totalSpent)}
                hint="Delivery charges included"
              />
              <StatCard
                icon={Truck}
                label="Upcoming deliveries"
                value={String(stats.data.upcomingOrders)}
                hint="Confirmed or on the way"
              />
            </dl>

            {stats.data.refundPending > 0 && (
              <div role="status" className="alert alert-warning mt-4">
                <CircleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  {stats.data.refundPending === 1
                    ? "1 order is waiting for a refund."
                    : `${stats.data.refundPending} orders are waiting for a refund.`}{" "}
                  The KrishiHaat team will contact you about it. See{" "}
                  <Link href="/dashboard/user/orders" className="link font-semibold">
                    My orders
                  </Link>
                  .
                </span>
              </div>
            )}
          </>
        )}
      </section>

      <section aria-labelledby="recent-orders">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="recent-orders" className="text-2xl font-semibold">
            Recent orders
          </h2>
          {orders.data && orders.data.length > 0 && (
            <Link href="/dashboard/user/orders" className="btn btn-outline btn-sm">
              See all {orders.data.length} orders
            </Link>
          )}
        </div>

        <div className="mt-4">
          {orders.isLoading && <ListSkeleton label="Loading your orders" rows={2} rowClassName="h-56" />}

          {orders.error && (
            <ErrorState title="We could not load your orders" message={orders.error.message} onRetry={orders.retry} />
          )}

          {orders.data && orders.data.length === 0 && (
            <EmptyState
              icon={ShoppingBasket}
              title="You have not ordered anything yet"
              message="Pick a harvest batch, choose how many kilograms you want and pay online."
            >
              <Link href="/batches" className="btn btn-primary">
                Browse batches
              </Link>
            </EmptyState>
          )}

          {orders.data && orders.data.length > 0 && (
            <ul className="space-y-4">
              {orders.data.slice(0, RECENT_ORDERS).map((order) => (
                <li key={order._id}>
                  <OrderCard order={order} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

export default BuyerOverview;

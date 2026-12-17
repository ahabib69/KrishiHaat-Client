"use client";

import { SearchX, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { useLanguage } from "@/hooks/useLanguage";
import type { Order, OrderStatus } from "@/types/order";
import OrderCard from "./OrderCard";

// The statuses of the "Show" list, in the order a buyer most often looks for them
const statusOptions: OrderStatus[] = ["confirmed", "dispatched", "delivered", "cancelled", "failed", "pending"];

// Every order of the logged-in buyer, newest first. The API knows the buyer from the token.
const OrderHistory = () => {
  const { data: orders, error, isLoading, retry } = useApiData<Order[]>("/orders/my");
  const [status, setStatus] = useState("");
  const { t } = useLanguage();
  const text = t.buyer;

  if (isLoading) {
    return <ListSkeleton label={text.loadingOrders} rows={3} rowClassName="h-56" />;
  }

  if (error || !orders) {
    return (
      <ErrorState
        title={text.ordersError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBasket}
        title={text.noOrdersTitle}
        message={text.noOrdersText}
      >
        <Link href="/batches" className="btn btn-primary">
          {t.common.browseBatches}
        </Link>
      </EmptyState>
    );
  }

  const shownOrders = status ? orders.filter((order) => order.status === status) : orders;

  return (
    <div>
      <h2 className="sr-only">{text.orderList}</h2>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label htmlFor="order-status" className="mb-1.5 block text-sm font-medium">
            {text.show}
          </label>
          <select
            id="order-status"
            className="select w-full sm:w-56"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">{text.allOrders}</option>
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {t.status.order[option]}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-base-content/75" role="status">
          {text.showing(shownOrders.length, orders.length)}
        </p>
      </div>

      {shownOrders.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={SearchX} title={text.noStatusTitle} message={text.noStatusText}>
            <button type="button" onClick={() => setStatus("")} className="btn btn-outline">
              {text.showAll}
            </button>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 space-y-4" aria-label={text.ordersLabel}>
          {shownOrders.map((order) => (
            <li key={order._id}>
              <OrderCard order={order} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderHistory;

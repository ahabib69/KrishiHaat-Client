"use client";

import { SearchX, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import type { Order, OrderStatus } from "@/types/order";
import OrderCard from "./OrderCard";

const statusOptions: { value: OrderStatus; label: string }[] = [
  { value: "confirmed", label: "Confirmed" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
  { value: "failed", label: "Failed" },
  { value: "pending", label: "Pending" },
];

// Every order of the logged-in buyer, newest first. The API knows the buyer from the token.
const OrderHistory = () => {
  const { data: orders, error, isLoading, retry } = useApiData<Order[]>("/orders/my");
  const [status, setStatus] = useState("");

  if (isLoading) {
    return <ListSkeleton label="Loading your orders" rows={3} rowClassName="h-56" />;
  }

  if (error || !orders) {
    return (
      <ErrorState
        title="We could not load your orders"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBasket}
        title="You have not ordered anything yet"
        message="Pick a harvest batch, choose how many kilograms you want and pay online. Your orders will be listed here."
      >
        <Link href="/batches" className="btn btn-primary">
          Browse batches
        </Link>
      </EmptyState>
    );
  }

  const shownOrders = status ? orders.filter((order) => order.status === status) : orders;

  return (
    <div>
      <h2 className="sr-only">Order list</h2>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label htmlFor="order-status" className="mb-1.5 block text-sm font-medium">
            Show
          </label>
          <select
            id="order-status"
            className="select w-full sm:w-56"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All orders</option>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-base-content/75" role="status">
          Showing {shownOrders.length} of {orders.length} {orders.length === 1 ? "order" : "orders"}
        </p>
      </div>

      {shownOrders.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={SearchX} title="No orders with this status" message="Choose another status to see your other orders.">
            <button type="button" onClick={() => setStatus("")} className="btn btn-outline">
              Show all orders
            </button>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 space-y-4" aria-label="Orders">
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

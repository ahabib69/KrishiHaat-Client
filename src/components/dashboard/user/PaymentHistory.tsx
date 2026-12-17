"use client";

import { Receipt } from "lucide-react";
import Link from "next/link";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PaymentsTable from "@/components/dashboard/PaymentsTable";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import type { Payment } from "@/types/payment";

// The payment records of the logged-in buyer, as the server saved them after each SSLCommerz answer
const PaymentHistory = () => {
  const { data: payments, error, isLoading, retry } = useApiData<Payment[]>("/payments/my");

  if (isLoading) {
    return <ListSkeleton label="Loading your payments" rows={5} rowClassName="h-12" />;
  }

  if (error || !payments) {
    return (
      <ErrorState
        title="We could not load your payments"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  if (payments.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="No payments yet"
        message="A record appears here every time a payment for one of your orders is verified, fails or is cancelled."
      >
        <Link href="/batches" className="btn btn-primary">
          Browse batches
        </Link>
      </EmptyState>
    );
  }

  return (
    <div>
      <PaymentsTable payments={payments} />
      <p className="mt-3 text-sm text-base-content/75">
        “Verified” means SSLCommerz confirmed the payment to KrishiHaat. If an order was cancelled after a verified
        payment, it is marked “Refund pending” in{" "}
        <Link href="/dashboard/user/orders" className="link link-primary font-medium">
          My orders
        </Link>
        .
      </p>
    </div>
  );
};

export default PaymentHistory;

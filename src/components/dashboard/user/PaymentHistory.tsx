"use client";

import { Receipt } from "lucide-react";
import Link from "next/link";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PaymentsTable from "@/components/dashboard/PaymentsTable";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { useLanguage } from "@/hooks/useLanguage";
import type { Payment } from "@/types/payment";

// The payment records of the logged-in buyer, as the server saved them after each SSLCommerz answer
const PaymentHistory = () => {
  const { data: payments, error, isLoading, retry } = useApiData<Payment[]>("/payments/my");
  const { t } = useLanguage();
  const text = t.buyer;

  if (isLoading) {
    return <ListSkeleton label={text.loadingPayments} rows={5} rowClassName="h-12" />;
  }

  if (error || !payments) {
    return (
      <ErrorState
        title={text.paymentsError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (payments.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title={text.noPaymentsTitle}
        message={text.noPaymentsText}
      >
        <Link href="/batches" className="btn btn-primary">
          {t.common.browseBatches}
        </Link>
      </EmptyState>
    );
  }

  return (
    <div>
      <PaymentsTable payments={payments} />
      <p className="mt-3 text-sm text-base-content/75">
        {text.paymentsNoteBefore}{" "}
        <Link href="/dashboard/user/orders" className="link link-primary font-medium">
          {text.myOrders}
        </Link>
        {text.paymentsNoteAfter}
      </p>
    </div>
  );
};

export default PaymentHistory;

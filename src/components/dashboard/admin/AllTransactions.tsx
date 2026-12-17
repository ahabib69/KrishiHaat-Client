"use client";

import { Receipt, SearchX } from "lucide-react";
import { useState } from "react";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PaymentsTable from "@/components/dashboard/PaymentsTable";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import type { Payment } from "@/types/payment";

const resultOptions = [
  { value: "VALID", label: "Verified" },
  { value: "FAILED", label: "Failed" },
  { value: "CANCELLED", label: "Cancelled" },
];

// Every payment record of KrishiHaat, newest first
const AllTransactions = () => {
  const { data: payments, error, isLoading, retry } = useApiData<Payment[]>("/admin/payments");
  const [result, setResult] = useState("");

  if (isLoading) {
    return <ListSkeleton label="Loading the transactions" rows={6} rowClassName="h-12" />;
  }

  if (error || !payments) {
    return (
      <ErrorState
        title="We could not load the transactions"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  if (payments.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="No transactions yet"
        message="A record is saved every time SSLCommerz reports a payment as verified, failed or cancelled."
      />
    );
  }

  const shownPayments = result ? payments.filter((payment) => payment.status === result) : payments;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label htmlFor="payment-result" className="mb-1.5 block text-sm font-medium">
            Result
          </label>
          <select
            id="payment-result"
            className="select w-full sm:w-56"
            value={result}
            onChange={(event) => setResult(event.target.value)}
          >
            <option value="">All results</option>
            {resultOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-base-content/75" role="status">
          Showing {shownPayments.length} of {payments.length} {payments.length === 1 ? "transaction" : "transactions"}
        </p>
      </div>

      <div className="mt-4">
        {shownPayments.length === 0 ? (
          <EmptyState icon={SearchX} title="No transaction with this result" message="Choose another result to see the other transactions.">
            <button type="button" onClick={() => setResult("")} className="btn btn-outline">
              Show all transactions
            </button>
          </EmptyState>
        ) : (
          <PaymentsTable payments={shownPayments} showPeople />
        )}
      </div>
    </div>
  );
};

export default AllTransactions;

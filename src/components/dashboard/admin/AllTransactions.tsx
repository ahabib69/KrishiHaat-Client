"use client";

import { Receipt, SearchX } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import PaymentsTable from "@/components/dashboard/PaymentsTable";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import type { Payment } from "@/types/payment";

const resultOptions = ["VALID", "FAILED", "CANCELLED"] as const;

// Every payment record of KrishiHaat, newest first
const AllTransactions = () => {
  const { t } = useLanguage();
  const { data: payments, error, isLoading, retry } = useApiData<Payment[]>("/admin/payments");
  const [result, setResult] = useState("");

  if (isLoading) {
    return <ListSkeleton label={t.admin.transactions.loading} rows={6} rowClassName="h-12" />;
  }

  if (error || !payments) {
    return (
      <ErrorState
        title={t.admin.transactions.loadError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  if (payments.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title={t.admin.transactions.noTransactionsTitle}
        message={t.admin.transactions.noTransactionsText}
      />
    );
  }

  const shownPayments = result ? payments.filter((payment) => payment.status === result) : payments;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label htmlFor="payment-result" className="mb-1.5 block text-sm font-medium">
            {t.admin.transactions.result}
          </label>
          <select
            id="payment-result"
            className="select w-full sm:w-56"
            value={result}
            onChange={(event) => setResult(event.target.value)}
          >
            <option value="">{t.admin.transactions.allResults}</option>
            {resultOptions.map((option) => (
              <option key={option} value={option}>
                {t.status.result[option]}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-base-content/75" role="status">
          {t.admin.transactions.showing(shownPayments.length, payments.length)}
        </p>
      </div>

      <div className="mt-4">
        {shownPayments.length === 0 ? (
          <EmptyState icon={SearchX} title={t.admin.transactions.noMatchTitle} message={t.admin.transactions.noMatchText}>
            <button type="button" onClick={() => setResult("")} className="btn btn-outline">
              {t.admin.transactions.showAll}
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

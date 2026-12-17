"use client";

import { Ban, CircleCheck, CircleX, Clock, LogIn, RefreshCw, SearchX, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import InvoiceButton from "@/components/shared/InvoiceButton";
import { useLanguage } from "@/hooks/useLanguage";
import { ApiError, apiFetch } from "@/lib/api";
import type { Order } from "@/types/order";
import OrderSummary from "./OrderSummary";

type Result = {
  // The name of the message in the dictionary (payment.results)
  name: "paid" | "refund" | "failed" | "cancelled" | "waiting";
  icon: LucideIcon;
  iconClassName: string;
};

// The message is chosen from the order saved on the server.
// It never depends on which page address the browser was sent to.
const getResult = (order: Order): Result => {
  if (order.paymentStatus === "paid") {
    return { name: "paid", icon: CircleCheck, iconClassName: "text-success" };
  }

  if (order.paymentStatus === "refund_pending") {
    return { name: "refund", icon: TriangleAlert, iconClassName: "text-warning" };
  }

  if (order.status === "failed") {
    return { name: "failed", icon: CircleX, iconClassName: "text-error" };
  }

  if (order.status === "cancelled") {
    return { name: "cancelled", icon: Ban, iconClassName: "text-base-content/60" };
  }

  return { name: "waiting", icon: Clock, iconClassName: "text-accent" };
};

// Shown on /payment/success, /payment/fail and /payment/cancel.
// SSLCommerz sends the buyer back with ?tranId=..., and this component loads that order from the API.
const PaymentResult = () => {
  const { t } = useLanguage();
  const pathname = usePathname();
  const tranId = useSearchParams().get("tranId") ?? "";

  const [order, setOrder] = useState<Order | null>(null);
  const [problem, setProblem] = useState<"" | "login" | "not-found" | "error">("");
  const [isChecking, setIsChecking] = useState(false);
  const [checkCount, setCheckCount] = useState(0);

  useEffect(() => {
    if (!tranId) {
      return;
    }

    // Only the buyer's own orders are returned, so a tranId of someone else's order gives "not found"
    apiFetch<Order>(`/orders/my/${encodeURIComponent(tranId)}`)
      .then((loadedOrder) => {
        setOrder(loadedOrder);
        setProblem("");
      })
      .catch((error: unknown) => {
        const status = error instanceof ApiError ? error.status : 0;

        if (status === 401) {
          setProblem("login");
        } else if (status === 404) {
          setProblem("not-found");
        } else {
          setProblem("error");
        }
      })
      .finally(() => setIsChecking(false));
  }, [tranId, checkCount]);

  const checkAgain = () => {
    setIsChecking(true);
    setCheckCount((count) => count + 1);
  };

  if (!tranId || problem === "not-found") {
    return (
      <section className="card border border-base-300 bg-base-100 text-center">
        <div className="card-body items-center">
          <SearchX className="h-14 w-14 text-base-content/60" aria-hidden="true" />
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{t.payment.notFoundTitle}</h1>
          <p className="max-w-md text-base-content/75">{t.payment.notFoundText}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard" className="btn btn-primary">
              {t.payment.goToDashboard}
            </Link>
            <Link href="/" className="btn btn-ghost">
              {t.payment.backToHome}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (problem === "login") {
    // After logging in, the buyer comes back to this same page
    const loginUrl = `/login?redirect=${encodeURIComponent(`${pathname}?tranId=${encodeURIComponent(tranId)}`)}`;

    return (
      <section className="card border border-base-300 bg-base-100 text-center">
        <div className="card-body items-center">
          <LogIn className="h-14 w-14 text-primary" aria-hidden="true" />
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{t.payment.loginTitle}</h1>
          <p className="max-w-md text-base-content/75">{t.payment.loginText}</p>
          <Link href={loginUrl} className="btn btn-primary mt-4">
            {t.payment.login}
          </Link>
        </div>
      </section>
    );
  }

  if (problem === "error") {
    return (
      <section className="card border border-base-300 bg-base-100 text-center">
        <div className="card-body items-center">
          <TriangleAlert className="h-14 w-14 text-warning" aria-hidden="true" />
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{t.payment.errorTitle}</h1>
          <p className="max-w-md text-base-content/75">{t.payment.errorText}</p>
          <button type="button" className="btn btn-primary mt-4" onClick={checkAgain} disabled={isChecking}>
            <RefreshCw className={`h-4 w-4 ${isChecking ? "animate-spin" : ""}`} aria-hidden="true" />
            {t.common.tryAgain}
          </button>
        </div>
      </section>
    );
  }

  if (!order) {
    return <div className="skeleton h-96 w-full" role="status" aria-label={t.payment.loading} />;
  }

  const result = getResult(order);
  const resultText = t.payment.results[result.name];
  const ResultIcon = result.icon;
  const isWaiting = order.status === "pending" && order.paymentStatus === "unpaid";

  return (
    <section className="card border border-base-300 bg-base-100 text-center">
      <div className="card-body items-center">
        <div role="status" className="flex flex-col items-center">
          <ResultIcon className={`h-14 w-14 ${result.iconClassName}`} aria-hidden="true" />
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{resultText.title}</h1>
          <p className="mt-2 max-w-md text-base-content/75">{resultText.text}</p>
        </div>

        <div className="mt-6 w-full">
          <OrderSummary order={order} />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {isWaiting && (
            <button type="button" className="btn btn-primary" onClick={checkAgain} disabled={isChecking}>
              <RefreshCw className={`h-4 w-4 ${isChecking ? "animate-spin" : ""}`} aria-hidden="true" />
              {t.payment.checkAgain}
            </button>
          )}
          <Link href="/dashboard" className={`btn ${isWaiting ? "btn-outline btn-primary" : "btn-primary"}`}>
            {t.payment.goToDashboard}
          </Link>
          {order.paymentStatus !== "unpaid" && <InvoiceButton tranId={order.tranId} className="btn btn-outline" />}
          <Link href="/" className="btn btn-ghost">
            {t.payment.backToHome}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PaymentResult;

"use client";

import { Ban, CircleCheck, CircleX, Clock, LogIn, RefreshCw, SearchX, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import InvoiceButton from "@/components/shared/InvoiceButton";
import { ApiError, apiFetch } from "@/lib/api";
import type { Order } from "@/types/order";
import OrderSummary from "./OrderSummary";

type Result = {
  icon: LucideIcon;
  iconClassName: string;
  title: string;
  text: string;
};

// The message is chosen from the order saved on the server.
// It never depends on which page address the browser was sent to.
const getResult = (order: Order): Result => {
  if (order.paymentStatus === "paid") {
    return {
      icon: CircleCheck,
      iconClassName: "text-success",
      title: "Payment successful",
      text: "Your pre-order is confirmed. The farm will send it to you after the harvest.",
    };
  }

  if (order.paymentStatus === "refund_pending") {
    return {
      icon: TriangleAlert,
      iconClassName: "text-warning",
      title: "Payment received, but the order could not be confirmed",
      text: "This batch is no longer available, so your order was cancelled. Your payment is marked for a refund and the KrishiHaat team will contact you about it.",
    };
  }

  if (order.status === "failed") {
    return {
      icon: CircleX,
      iconClassName: "text-error",
      title: "Payment failed",
      text: "The payment did not go through, so this order is not confirmed and nothing was reserved. You can place the order again.",
    };
  }

  if (order.status === "cancelled") {
    return {
      icon: Ban,
      iconClassName: "text-base-content/60",
      title: "Payment cancelled",
      text: "The payment was cancelled, so this order is not confirmed and nothing was reserved.",
    };
  }

  return {
    icon: Clock,
    iconClassName: "text-accent",
    title: "Payment not confirmed yet",
    text: "We have not received a confirmed payment for this order. If you have just paid, wait a moment and check again.",
  };
};

// Shown on /payment/success, /payment/fail and /payment/cancel.
// SSLCommerz sends the buyer back with ?tranId=..., and this component loads that order from the API.
const PaymentResult = () => {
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
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">We could not find this order</h1>
          <p className="max-w-md text-base-content/75">
            The link has no valid transaction ID, or the order belongs to another account. Your orders are
            listed in your dashboard.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard" className="btn btn-primary">
              Go to dashboard
            </Link>
            <Link href="/" className="btn btn-ghost">
              Back to home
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
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Log in to see your order</h1>
          <p className="max-w-md text-base-content/75">
            Your login has ended while you were on the payment page. Log in again to see the result of this
            payment.
          </p>
          <Link href={loginUrl} className="btn btn-primary mt-4">
            Log in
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
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">We could not load this order</h1>
          <p className="max-w-md text-base-content/75">
            Something went wrong while loading the result. Your payment is not affected by this. Please try
            again.
          </p>
          <button type="button" className="btn btn-primary mt-4" onClick={checkAgain} disabled={isChecking}>
            <RefreshCw className={`h-4 w-4 ${isChecking ? "animate-spin" : ""}`} aria-hidden="true" />
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (!order) {
    return <div className="skeleton h-96 w-full" role="status" aria-label="Loading the payment result" />;
  }

  const result = getResult(order);
  const ResultIcon = result.icon;
  const isWaiting = order.status === "pending" && order.paymentStatus === "unpaid";

  return (
    <section className="card border border-base-300 bg-base-100 text-center">
      <div className="card-body items-center">
        <div role="status" className="flex flex-col items-center">
          <ResultIcon className={`h-14 w-14 ${result.iconClassName}`} aria-hidden="true" />
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{result.title}</h1>
          <p className="mt-2 max-w-md text-base-content/75">{result.text}</p>
        </div>

        <div className="mt-6 w-full">
          <OrderSummary order={order} />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {isWaiting && (
            <button type="button" className="btn btn-primary" onClick={checkAgain} disabled={isChecking}>
              <RefreshCw className={`h-4 w-4 ${isChecking ? "animate-spin" : ""}`} aria-hidden="true" />
              Check again
            </button>
          )}
          <Link href="/dashboard" className={`btn ${isWaiting ? "btn-outline btn-primary" : "btn-primary"}`}>
            Go to dashboard
          </Link>
          {order.paymentStatus !== "unpaid" && <InvoiceButton tranId={order.tranId} className="btn btn-outline" />}
          <Link href="/" className="btn btn-ghost">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PaymentResult;

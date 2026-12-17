"use client";

import { useLanguage } from "@/hooks/useLanguage";
import type { OrderStatus, PaymentStatus } from "@/types/order";
import type { PaymentResult } from "@/types/payment";

// One place for the label and colour of every order and payment status,
// so a status looks the same on every page. The labels are in the dictionary (status).

const orderClasses: Record<OrderStatus, string> = {
  pending: "badge-ghost",
  confirmed: "badge-success",
  dispatched: "badge-info",
  delivered: "badge-neutral",
  failed: "badge-error",
  cancelled: "badge-error badge-outline",
};

const paymentClasses: Record<PaymentStatus, string> = {
  unpaid: "badge-outline",
  paid: "badge-success badge-outline",
  refund_pending: "badge-warning",
};

// What SSLCommerz said about one payment attempt
const resultClasses: Record<PaymentResult, string> = {
  VALID: "badge-success",
  FAILED: "badge-error",
  CANCELLED: "badge-error badge-outline",
};

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
  const { t } = useLanguage();

  return <span className={`badge font-medium ${orderClasses[status]}`}>{t.status.order[status]}</span>;
};

export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => {
  const { t } = useLanguage();

  return <span className={`badge font-medium ${paymentClasses[status]}`}>{t.status.payment[status]}</span>;
};

export const PaymentResultBadge = ({ status }: { status: PaymentResult }) => {
  const { t } = useLanguage();

  return <span className={`badge font-medium ${resultClasses[status]}`}>{t.status.result[status]}</span>;
};

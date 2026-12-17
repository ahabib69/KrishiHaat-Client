import type { OrderStatus, PaymentStatus } from "@/types/order";
import type { PaymentResult } from "@/types/payment";

// One place for the label and colour of every order and payment status,
// so a status looks the same on every page.

const orderBadges: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "badge-ghost" },
  confirmed: { label: "Confirmed", className: "badge-success" },
  dispatched: { label: "Dispatched", className: "badge-info" },
  delivered: { label: "Delivered", className: "badge-neutral" },
  failed: { label: "Failed", className: "badge-error" },
  cancelled: { label: "Cancelled", className: "badge-error badge-outline" },
};

const paymentBadges: Record<PaymentStatus, { label: string; className: string }> = {
  unpaid: { label: "Unpaid", className: "badge-outline" },
  paid: { label: "Paid", className: "badge-success badge-outline" },
  refund_pending: { label: "Refund pending", className: "badge-warning" },
};

// What SSLCommerz said about one payment attempt
const resultBadges: Record<PaymentResult, { label: string; className: string }> = {
  VALID: { label: "Verified", className: "badge-success" },
  FAILED: { label: "Failed", className: "badge-error" },
  CANCELLED: { label: "Cancelled", className: "badge-error badge-outline" },
};

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
  const badge = orderBadges[status];

  return <span className={`badge font-medium ${badge.className}`}>{badge.label}</span>;
};

export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => {
  const badge = paymentBadges[status];

  return <span className={`badge font-medium ${badge.className}`}>{badge.label}</span>;
};

export const PaymentResultBadge = ({ status }: { status: PaymentResult }) => {
  const badge = resultBadges[status];

  return <span className={`badge font-medium ${badge.className}`}>{badge.label}</span>;
};

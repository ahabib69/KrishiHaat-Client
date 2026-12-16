import type { OrderStatus, PaymentStatus } from "@/types/order";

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

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
  const badge = orderBadges[status];

  return <span className={`badge font-medium ${badge.className}`}>{badge.label}</span>;
};

export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => {
  const badge = paymentBadges[status];

  return <span className={`badge font-medium ${badge.className}`}>{badge.label}</span>;
};

import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/StatusBadge";
import { formatTaka } from "@/lib/format";
import type { Order } from "@/types/order";

// The order details under the payment result message
const OrderSummary = ({ order }: { order: Order }) => {
  const details = [
    { label: "Batch", value: order.batchTitle },
    { label: "Farm / group", value: order.farmName },
    { label: "Quantity", value: `${order.quantityKg} kg` },
    { label: "Total (with delivery)", value: formatTaka(order.totalAmount) },
  ];

  return (
    <dl className="grid gap-4 border-t border-base-300 pt-5 text-left sm:grid-cols-2">
      {details.map((detail) => (
        <div key={detail.label}>
          <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">{detail.label}</dt>
          <dd className="mt-1 break-words font-medium">{detail.value}</dd>
        </div>
      ))}
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">Order</dt>
        <dd className="mt-1">
          <OrderStatusBadge status={order.status} />
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">Payment</dt>
        <dd className="mt-1">
          <PaymentStatusBadge status={order.paymentStatus} />
        </dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">Transaction ID</dt>
        <dd className="mt-1 break-all font-mono text-sm">{order.tranId}</dd>
      </div>
    </dl>
  );
};

export default OrderSummary;

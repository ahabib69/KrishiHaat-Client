import Link from "next/link";
import BatchImage from "@/components/batch/BatchImage";
import InvoiceButton from "@/components/shared/InvoiceButton";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/StatusBadge";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Order } from "@/types/order";

// One sentence that tells the buyer where the order stands
const getOrderNote = (order: Order) => {
  if (order.paymentStatus === "refund_pending") {
    return "You paid for this order, but the batch could not supply it, so the order was cancelled. Your payment is marked for a refund and the KrishiHaat team will contact you about it. The refund has not been sent yet.";
  }

  switch (order.status) {
    case "pending":
      return "The payment for this order was not finished. Nothing is reserved until a payment is verified.";
    case "confirmed":
      return `Paid and reserved. The farm sends it after the harvest on ${formatDate(order.harvestDate)}.`;
    case "dispatched":
      return "The farm has dispatched this batch. Your order is on the way.";
    case "delivered":
      return "This order was delivered.";
    case "failed":
      return "The payment did not go through, so nothing was reserved.";
    default:
      return "The payment was cancelled, so nothing was reserved.";
  }
};

// An order of the buyer with everything that was saved when it was placed
const OrderCard = ({ order }: { order: Order }) => {
  const details = [
    { label: "Quantity", value: `${formatKg(order.quantityKg)} × ${formatTaka(order.pricePerKg)}` },
    { label: "Delivery charge", value: formatTaka(order.deliveryCharge) },
    { label: "Total", value: formatTaka(order.totalAmount) },
    { label: "Harvest date", value: formatDate(order.harvestDate) },
    { label: "Ordered on", value: formatDate(order.createdAt) },
    { label: "Deliver to", value: `${order.deliveryAddress}, ${order.deliveryDistrict}` },
  ];

  return (
    <article className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-5" data-testid="order-card">
      <div className="flex gap-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-field bg-base-200 sm:h-24 sm:w-24">
          <BatchImage src={order.image} alt={order.cropName} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
          <h3 className="mt-2 break-words text-lg font-semibold leading-snug">
            <Link href={`/batches/${order.batchId}`} className="rounded-field hover:text-primary hover:underline">
              {order.batchTitle}
            </Link>
          </h3>
          <p className="text-sm text-base-content/75">
            {order.cropName} from {order.farmName}
          </p>
        </div>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-base-300 pt-4 sm:grid-cols-2 xl:grid-cols-3">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">{detail.label}</dt>
            <dd className="mt-0.5 break-words font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 rounded-field bg-base-200 px-3 py-2 text-sm text-base-content/85" data-testid="order-note">
        {getOrderNote(order)}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="break-all font-mono text-xs text-base-content/70">Transaction ID: {order.tranId}</p>
        {/* The server gives an invoice only for an order with a verified payment */}
        {order.paymentStatus !== "unpaid" && <InvoiceButton tranId={order.tranId} />}
      </div>
    </article>
  );
};

export default OrderCard;

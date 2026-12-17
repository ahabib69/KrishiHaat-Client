"use client";

import Link from "next/link";
import BatchImage from "@/components/batch/BatchImage";
import InvoiceButton from "@/components/shared/InvoiceButton";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/StatusBadge";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Language } from "@/lib/language";
import type { Dictionary } from "@/locales/en";
import type { Order } from "@/types/order";

// One sentence that tells the buyer where the order stands
const getOrderNote = (order: Order, notes: Dictionary["buyer"]["notes"], language: Language) => {
  if (order.paymentStatus === "refund_pending") {
    return notes.refund;
  }

  if (order.status === "confirmed") {
    return notes.confirmed(formatDate(order.harvestDate, language));
  }

  return notes[order.status];
};

// An order of the buyer with everything that was saved when it was placed
const OrderCard = ({ order }: { order: Order }) => {
  const { language, t } = useLanguage();
  const text = t.buyer;
  const district = t.common.districts[order.deliveryDistrict] ?? order.deliveryDistrict;

  const details = [
    { label: text.quantity, value: `${formatKg(order.quantityKg, language)} × ${formatTaka(order.pricePerKg)}` },
    { label: text.deliveryCharge, value: formatTaka(order.deliveryCharge) },
    { label: text.total, value: formatTaka(order.totalAmount) },
    { label: text.harvestDate, value: formatDate(order.harvestDate, language) },
    { label: text.orderedOn, value: formatDate(order.createdAt, language) },
    { label: text.deliverTo, value: `${order.deliveryAddress}, ${district}` },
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
            {text.cropFromFarm(order.cropName, order.farmName)}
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
        {getOrderNote(order, text.notes, language)}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="break-all font-mono text-xs text-base-content/70">
          {t.common.transactionId}: {order.tranId}
        </p>
        {/* The server gives an invoice only for an order with a verified payment */}
        {order.paymentStatus !== "unpaid" && <InvoiceButton tranId={order.tranId} />}
      </div>
    </article>
  );
};

export default OrderCard;

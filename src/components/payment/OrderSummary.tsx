"use client";

import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/StatusBadge";
import { useLanguage } from "@/hooks/useLanguage";
import { formatKg, formatTaka } from "@/lib/format";
import type { Order } from "@/types/order";

// The order details under the payment result message
const OrderSummary = ({ order }: { order: Order }) => {
  const { language, t } = useLanguage();

  const details = [
    { label: t.payment.batch, value: order.batchTitle },
    { label: t.payment.farm, value: order.farmName },
    { label: t.payment.quantity, value: formatKg(order.quantityKg, language) },
    { label: t.payment.total, value: formatTaka(order.totalAmount) },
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
        <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">{t.payment.order}</dt>
        <dd className="mt-1">
          <OrderStatusBadge status={order.status} />
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">{t.payment.payment}</dt>
        <dd className="mt-1">
          <PaymentStatusBadge status={order.paymentStatus} />
        </dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">{t.common.transactionId}</dt>
        <dd className="mt-1 break-all font-mono text-sm">{order.tranId}</dd>
      </div>
    </dl>
  );
};

export default OrderSummary;

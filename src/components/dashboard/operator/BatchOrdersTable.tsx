"use client";

import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/StatusBadge";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Order } from "@/types/order";

// The paid orders of one batch, with what the operator needs to deliver them.
// On a narrow screen the table scrolls sideways inside its own box.
const BatchOrdersTable = ({ orders }: { orders: Order[] }) => {
  const { language, t } = useLanguage();
  const text = t.operator.batchOrders;

  return (
    <div
      className="overflow-x-auto rounded-box border border-base-300"
      tabIndex={0}
      role="region"
      aria-label={text.label}
    >
      <table className="table">
        <thead>
          <tr>
            <th scope="col">{text.buyer}</th>
            <th scope="col">{text.deliverTo}</th>
            <th scope="col" className="text-right">
              {text.quantity}
            </th>
            <th scope="col" className="text-right">
              {text.total}
            </th>
            <th scope="col">{text.order}</th>
            <th scope="col">{text.payment}</th>
            <th scope="col">{text.orderedOn}</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>
                <span className="block font-medium">{order.buyerName}</span>
                <span className="block text-sm text-base-content/75">{order.buyerPhone}</span>
              </td>
              <td className="min-w-48">
                {order.deliveryAddress}, {t.common.districts[order.deliveryDistrict] ?? order.deliveryDistrict}
              </td>
              <td className="whitespace-nowrap text-right">{formatKg(order.quantityKg, language)}</td>
              <td className="whitespace-nowrap text-right font-medium">{formatTaka(order.totalAmount)}</td>
              <td>
                <OrderStatusBadge status={order.status} />
              </td>
              <td>
                <PaymentStatusBadge status={order.paymentStatus} />
              </td>
              <td className="whitespace-nowrap">{formatDate(order.createdAt, language)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BatchOrdersTable;

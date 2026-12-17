import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/StatusBadge";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Order } from "@/types/order";

// The paid orders of one batch, with what the operator needs to deliver them.
// On a narrow screen the table scrolls sideways inside its own box.
const BatchOrdersTable = ({ orders }: { orders: Order[] }) => {
  return (
    <div
      className="overflow-x-auto rounded-box border border-base-300"
      tabIndex={0}
      role="region"
      aria-label="Orders of this batch"
    >
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Buyer</th>
            <th scope="col">Deliver to</th>
            <th scope="col" className="text-right">
              Quantity
            </th>
            <th scope="col" className="text-right">
              Total
            </th>
            <th scope="col">Order</th>
            <th scope="col">Payment</th>
            <th scope="col">Ordered on</th>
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
                {order.deliveryAddress}, {order.deliveryDistrict}
              </td>
              <td className="whitespace-nowrap text-right">{formatKg(order.quantityKg)}</td>
              <td className="whitespace-nowrap text-right font-medium">{formatTaka(order.totalAmount)}</td>
              <td>
                <OrderStatusBadge status={order.status} />
              </td>
              <td>
                <PaymentStatusBadge status={order.paymentStatus} />
              </td>
              <td className="whitespace-nowrap">{formatDate(order.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BatchOrdersTable;

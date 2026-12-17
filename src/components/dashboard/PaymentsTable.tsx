import { PaymentResultBadge } from "@/components/shared/StatusBadge";
import { formatDate, formatTaka } from "@/lib/format";
import type { Payment } from "@/types/payment";

type PaymentsTableProps = {
  payments: Payment[];
  // The admin also sees who paid and which operator the payment belongs to
  showPeople?: boolean;
};

// The payment records of a buyer (My payments) or of everyone (the admin's Transactions page).
// On a narrow screen the table scrolls sideways inside its own box.
const PaymentsTable = ({ payments, showPeople = false }: PaymentsTableProps) => {
  return (
    <div className="overflow-x-auto rounded-box border border-base-300" tabIndex={0} role="region" aria-label="Payments">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Transaction ID</th>
            <th scope="col">Crop</th>
            {showPeople && <th scope="col">Buyer</th>}
            {showPeople && <th scope="col">Operator</th>}
            <th scope="col">Paid with</th>
            <th scope="col" className="text-right">
              Amount
            </th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment._id}>
              <td className="whitespace-nowrap">{formatDate(payment.createdAt)}</td>
              <td className="font-mono text-xs">{payment.tranId}</td>
              <td>{payment.cropName}</td>
              {showPeople && <td>{payment.buyerEmail}</td>}
              {showPeople && <td>{payment.operatorEmail}</td>}
              <td>{payment.cardType || "—"}</td>
              <td className="whitespace-nowrap text-right font-medium">{formatTaka(payment.amount)}</td>
              <td>
                <PaymentResultBadge status={payment.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentsTable;

"use client";

import { PaymentResultBadge } from "@/components/shared/StatusBadge";
import { useLanguage } from "@/hooks/useLanguage";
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
  const { language, t } = useLanguage();
  const text = t.dashboard.paymentsTable;

  return (
    <div className="overflow-x-auto rounded-box border border-base-300" tabIndex={0} role="region" aria-label={text.label}>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">{text.date}</th>
            <th scope="col">{text.transactionId}</th>
            <th scope="col">{text.crop}</th>
            {showPeople && <th scope="col">{text.buyer}</th>}
            {showPeople && <th scope="col">{text.operator}</th>}
            <th scope="col">{text.paidWith}</th>
            <th scope="col" className="text-right">
              {text.amount}
            </th>
            <th scope="col">{text.result}</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment._id}>
              <td className="whitespace-nowrap">{formatDate(payment.createdAt, language)}</td>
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

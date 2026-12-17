import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import AllTransactions from "@/components/dashboard/admin/AllTransactions";

export const metadata: Metadata = {
  title: "Transactions",
};

export default function AdminTransactionsPage() {
  return (
    <RoleGuard role="admin">
      <PageHeading
        eyebrow="Admin"
        title="Transactions"
        text="Every payment record, as SSLCommerz reported it to KrishiHaat."
      />
      <div className="mt-8">
        <AllTransactions />
      </div>
    </RoleGuard>
  );
}

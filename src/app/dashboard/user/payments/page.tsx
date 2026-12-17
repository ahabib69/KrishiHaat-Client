import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import PaymentHistory from "@/components/dashboard/user/PaymentHistory";

export const metadata: Metadata = {
  title: "My payments",
};

export default function BuyerPaymentsPage() {
  return (
    <RoleGuard role="user">
      <PageHeading
        eyebrow="Buyer"
        title="My payments"
        text="One record for each payment attempt, as SSLCommerz reported it to KrishiHaat."
      />
      <div className="mt-8">
        <PaymentHistory />
      </div>
    </RoleGuard>
  );
}

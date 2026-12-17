import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import OrderHistory from "@/components/dashboard/user/OrderHistory";

export const metadata: Metadata = {
  title: "My orders",
};

export default function BuyerOrdersPage() {
  return (
    <RoleGuard role="user">
      <PageHeading page="orders" />
      <div className="mt-8">
        <OrderHistory />
      </div>
    </RoleGuard>
  );
}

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
      <PageHeading
        eyebrow="Buyer"
        title="My orders"
        text="Every order you have placed, newest first, with the price and delivery details saved at that moment."
      />
      <div className="mt-8">
        <OrderHistory />
      </div>
    </RoleGuard>
  );
}

import type { Metadata } from "next";
import AccountOverview from "@/components/dashboard/AccountOverview";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import BuyerOverview from "@/components/dashboard/user/BuyerOverview";

export const metadata: Metadata = {
  title: "Buyer dashboard",
};

export default function BuyerDashboardPage() {
  return (
    <RoleGuard role="user">
      <PageHeading page="buyer" />
      <div className="mt-8 space-y-8">
        <BuyerOverview />
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

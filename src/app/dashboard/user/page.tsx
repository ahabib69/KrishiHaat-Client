import type { Metadata } from "next";
import AccountOverview from "@/components/dashboard/AccountOverview";
import RoleGuard from "@/components/dashboard/RoleGuard";

export const metadata: Metadata = {
  title: "Buyer dashboard",
};

export default function UserDashboardPage() {
  return (
    <RoleGuard role="user">
      <p className="eyebrow">Buyer</p>
      <h1 className="mt-2 text-3xl font-semibold">Buyer dashboard</h1>
      <div className="mt-6">
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

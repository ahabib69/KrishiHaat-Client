import type { Metadata } from "next";
import AccountOverview from "@/components/dashboard/AccountOverview";
import RoleGuard from "@/components/dashboard/RoleGuard";
import VerificationNotice from "@/components/dashboard/VerificationNotice";

export const metadata: Metadata = {
  title: "Operator dashboard",
};

export default function OperatorDashboardPage() {
  return (
    <RoleGuard role="operator">
      <p className="eyebrow">Farmer / Operator</p>
      <h1 className="mt-2 text-3xl font-semibold">Operator dashboard</h1>
      <div className="mt-6 space-y-6">
        <VerificationNotice />
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

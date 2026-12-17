import type { Metadata } from "next";
import AccountOverview from "@/components/dashboard/AccountOverview";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import VerificationNotice from "@/components/dashboard/VerificationNotice";
import OperatorOverview from "@/components/dashboard/operator/OperatorOverview";

export const metadata: Metadata = {
  title: "Operator dashboard",
};

export default function OperatorDashboardPage() {
  return (
    <RoleGuard role="operator">
      <PageHeading page="operator" />
      <div className="mt-6 space-y-8">
        <VerificationNotice />
        <OperatorOverview />
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

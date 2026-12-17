import type { Metadata } from "next";
import Link from "next/link";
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
      <PageHeading
        eyebrow="Operator"
        title="Operator dashboard"
        text="How your harvest batches are selling, counted from verified payments."
      >
        <Link href="/dashboard/operator/add-batch" className="btn btn-primary">
          Add a batch
        </Link>
      </PageHeading>
      <div className="mt-6 space-y-8">
        <VerificationNotice />
        <OperatorOverview />
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

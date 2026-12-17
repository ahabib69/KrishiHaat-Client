import type { Metadata } from "next";
import Link from "next/link";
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
      <PageHeading
        eyebrow="Buyer"
        title="Buyer dashboard"
        text="Your pre-orders at a glance: what you have paid for and what is still on the way."
      >
        <Link href="/batches" className="btn btn-primary">
          Browse batches
        </Link>
      </PageHeading>
      <div className="mt-8 space-y-8">
        <BuyerOverview />
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

import type { Metadata } from "next";
import AccountOverview from "@/components/dashboard/AccountOverview";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import AdminOverview from "@/components/dashboard/admin/AdminOverview";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

export default function AdminDashboardPage() {
  return (
    <RoleGuard role="admin">
      <PageHeading
        eyebrow="Admin"
        title="Admin dashboard"
        text="Accounts, batches and sales of the whole marketplace, counted from the database."
      />
      <div className="mt-8 space-y-8">
        <AdminOverview />
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

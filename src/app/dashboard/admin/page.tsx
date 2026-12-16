import type { Metadata } from "next";
import AccountOverview from "@/components/dashboard/AccountOverview";
import RoleGuard from "@/components/dashboard/RoleGuard";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

export default function AdminDashboardPage() {
  return (
    <RoleGuard role="admin">
      <p className="eyebrow">Admin</p>
      <h1 className="mt-2 text-3xl font-semibold">Admin dashboard</h1>
      <div className="mt-6">
        <AccountOverview />
      </div>
    </RoleGuard>
  );
}

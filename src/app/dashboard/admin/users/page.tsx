import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import UserManager from "@/components/dashboard/admin/UserManager";

export const metadata: Metadata = {
  title: "Users",
};

export default function AdminUsersPage() {
  return (
    <RoleGuard role="admin">
      <PageHeading page="users" />
      <div className="mt-8">
        <UserManager />
      </div>
    </RoleGuard>
  );
}

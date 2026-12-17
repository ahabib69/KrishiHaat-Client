import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import ProfileForm from "@/components/dashboard/ProfileForm";
import RoleGuard from "@/components/dashboard/RoleGuard";

export const metadata: Metadata = {
  title: "Profile",
};

export default function ProfilePage() {
  return (
    // No role: every logged-in account has a profile
    <RoleGuard>
      <div className="max-w-3xl">
        <PageHeading page="profile" />
        <div className="mt-8">
          <ProfileForm />
        </div>
      </div>
    </RoleGuard>
  );
}

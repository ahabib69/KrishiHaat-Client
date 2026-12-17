import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import CropManager from "@/components/dashboard/admin/CropManager";

export const metadata: Metadata = {
  title: "Crops",
};

export default function AdminCropsPage() {
  return (
    <RoleGuard role="admin">
      <PageHeading
        eyebrow="Admin"
        title="Crops"
        text="The crop catalog operators choose from when they create a batch."
      />
      <div className="mt-8">
        <CropManager />
      </div>
    </RoleGuard>
  );
}

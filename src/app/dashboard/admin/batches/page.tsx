import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import AllBatches from "@/components/dashboard/admin/AllBatches";

export const metadata: Metadata = {
  title: "All batches",
};

export default function AdminBatchesPage() {
  return (
    <RoleGuard role="admin">
      <PageHeading
        eyebrow="Admin"
        title="All batches"
        text="Every batch of every operator, whatever its status."
      />
      <div className="mt-8">
        <AllBatches />
      </div>
    </RoleGuard>
  );
}

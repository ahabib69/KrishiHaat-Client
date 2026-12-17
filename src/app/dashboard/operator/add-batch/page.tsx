import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import AddBatch from "@/components/dashboard/operator/AddBatch";

export const metadata: Metadata = {
  title: "Add a batch",
};

export default function AddBatchPage() {
  return (
    <RoleGuard role="operator">
      <PageHeading page="addBatch" />
      <div className="mt-8 max-w-3xl">
        <AddBatch />
      </div>
    </RoleGuard>
  );
}

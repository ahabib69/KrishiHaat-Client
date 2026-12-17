import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import MyBatches from "@/components/dashboard/operator/MyBatches";

export const metadata: Metadata = {
  title: "My batches",
};

export default function MyBatchesPage() {
  return (
    <RoleGuard role="operator">
      <PageHeading page="myBatches" />
      <div className="mt-8">
        <MyBatches />
      </div>
    </RoleGuard>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import MyBatches from "@/components/dashboard/operator/MyBatches";

export const metadata: Metadata = {
  title: "My batches",
};

export default function MyBatchesPage() {
  return (
    <RoleGuard role="operator">
      <PageHeading
        eyebrow="Operator"
        title="My batches"
        text="Every batch you created, with how much of it is sold. Open a batch to edit it, change its status or see its orders."
      >
        <Link href="/dashboard/operator/add-batch" className="btn btn-primary">
          Add a batch
        </Link>
      </PageHeading>
      <div className="mt-8">
        <MyBatches />
      </div>
    </RoleGuard>
  );
}

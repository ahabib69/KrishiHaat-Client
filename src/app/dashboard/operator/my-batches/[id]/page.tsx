import type { Metadata } from "next";
import PageHeading from "@/components/dashboard/PageHeading";
import RoleGuard from "@/components/dashboard/RoleGuard";
import ManageBatch from "@/components/dashboard/operator/ManageBatch";

export const metadata: Metadata = {
  title: "Manage batch",
};

// ManageBatch reads the batch ID from the address and loads the batch with its orders
export default function ManageBatchPage() {
  return (
    <RoleGuard role="operator">
      <PageHeading eyebrow="Operator" title="Manage batch" />
      <div className="mt-4">
        <ManageBatch />
      </div>
    </RoleGuard>
  );
}

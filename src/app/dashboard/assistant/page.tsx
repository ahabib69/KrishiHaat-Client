import type { Metadata } from "next";
import AssistantHeading from "@/components/assistant/AssistantHeading";
import HarvestAssistant from "@/components/assistant/HarvestAssistant";
import RoleGuard from "@/components/dashboard/RoleGuard";

export const metadata: Metadata = {
  title: "Harvest Assistant",
};

// Open to every logged-in account (buyer, operator and admin), so RoleGuard gets no role here
export default function AssistantPage() {
  return (
    <RoleGuard>
      <div className="mx-auto max-w-3xl">
        <AssistantHeading />
        <div className="mt-6">
          <HarvestAssistant />
        </div>
      </div>
    </RoleGuard>
  );
}

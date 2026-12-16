import type { Metadata } from "next";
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
        <p className="eyebrow">AI helper</p>
        <h1 className="mt-2 text-3xl font-semibold">Harvest Assistant</h1>
        {/* Hidden on a phone, so the chat and its input fit on one screen */}
        <p className="mt-2 hidden text-base-content/70 sm:block">
          Farming advice and answers about the harvest batches you can pre-order, in one chat.
        </p>
        <div className="mt-6">
          <HarvestAssistant />
        </div>
      </div>
    </RoleGuard>
  );
}

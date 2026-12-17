import { getOrderBlock } from "@/lib/batch";
import type { Batch } from "@/types/batch";

const blockedClassNames: Record<string, string> = {
  "Sold out": "badge-error",
  Dispatched: "badge-info",
  Delivered: "badge-neutral",
  Cancelled: "badge-error badge-outline bg-base-100",
};

// "Open for pre-order", or the reason the batch cannot be ordered (SOLD OUT, Dispatched, ...)
const BatchStatusBadge = ({ batch }: { batch: Batch }) => {
  const block = getOrderBlock(batch);

  if (!block) {
    return <span className="badge badge-success font-medium">Open for pre-order</span>;
  }

  return (
    <span className={`badge font-semibold uppercase tracking-wide ${blockedClassNames[block.label] ?? "badge-warning"}`}>
      {block.label}
    </span>
  );
};

export default BatchStatusBadge;

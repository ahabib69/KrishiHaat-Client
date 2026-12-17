"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { getOrderBlock } from "@/lib/batch";
import type { OrderBlock } from "@/lib/batch";
import type { Batch } from "@/types/batch";

// The reasons without a colour of their own ("Ordering closed") are yellow
const blockedClassNames: Partial<Record<OrderBlock, string>> = {
  "sold-out": "badge-error",
  dispatched: "badge-info",
  delivered: "badge-neutral",
  cancelled: "badge-error badge-outline bg-base-100",
};

// "Open for pre-order", or the reason the batch cannot be ordered (SOLD OUT, Dispatched, ...)
const BatchStatusBadge = ({ batch }: { batch: Batch }) => {
  const { t } = useLanguage();
  const block = getOrderBlock(batch);

  if (!block) {
    return <span className="badge badge-success font-medium">{t.batches.openForPreOrder}</span>;
  }

  return (
    <span className={`badge font-semibold uppercase tracking-wide ${blockedClassNames[block] ?? "badge-warning"}`}>
      {t.batches.blockLabels[block]}
    </span>
  );
};

export default BatchStatusBadge;

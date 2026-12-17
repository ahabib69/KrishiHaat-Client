"use client";

import { BadgeCheck } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { AssistantBatch } from "@/types/assistant";

// A batch the assistant mentioned, shown with the numbers saved in KrishiHaat.
// The AI writes the sentence above it; this card comes from the database.
const AssistantBatchCard = ({ batch }: { batch: AssistantBatch }) => {
  const { language, t } = useLanguage();
  const text = t.assistant.batchCard;
  const isSoldOut = batch.availableKg === 0;

  const details = [
    { label: text.price, value: `${formatTaka(batch.pricePerKg)} ${text.perKg}` },
    { label: text.inStock, value: isSoldOut ? text.soldOut : formatKg(batch.availableKg, language), isSoldOut },
    { label: text.harvestDate, value: formatDate(batch.harvestDate, language) },
    { label: text.minOrder, value: `${batch.minOrderKg} ${text.kg}` },
    { label: text.delivery, value: formatTaka(batch.deliveryCharge) },
  ];

  return (
    <article className="rounded-box border border-base-300 bg-base-100 p-3 sm:p-4">
      <p className="flex items-center gap-1.5 text-xs font-semibold text-success">
        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
        {text.live}
      </p>
      <h3 className="mt-1.5 break-words text-base font-semibold leading-snug">{batch.title}</h3>
      <p className="text-sm text-base-content/70">
        {batch.farmName}, {t.common.districts[batch.district] ?? batch.district}
      </p>

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-xs text-base-content/70">{detail.label}</dt>
            <dd className={`font-semibold ${detail.isSoldOut ? "text-error" : ""}`}>{detail.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
};

export default AssistantBatchCard;

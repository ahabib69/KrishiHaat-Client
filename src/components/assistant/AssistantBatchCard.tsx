import { BadgeCheck } from "lucide-react";
import { formatDate, formatTaka } from "@/lib/format";
import type { AssistantBatch } from "@/types/assistant";

// A batch the assistant mentioned, shown with the numbers saved in KrishiHaat.
// The AI writes the sentence above it; this card comes from the database.
const AssistantBatchCard = ({ batch }: { batch: AssistantBatch }) => {
  const isSoldOut = batch.availableKg === 0;

  const details = [
    { label: "Price", value: `${formatTaka(batch.pricePerKg)} per kg` },
    { label: "In stock", value: isSoldOut ? "Sold out" : `${batch.availableKg.toLocaleString("en-US")} kg` },
    { label: "Harvest date", value: formatDate(batch.harvestDate) },
    { label: "Minimum order", value: `${batch.minOrderKg} kg` },
    { label: "Delivery", value: formatTaka(batch.deliveryCharge) },
  ];

  return (
    <article className="rounded-box border border-base-300 bg-base-100 p-3 sm:p-4">
      <p className="flex items-center gap-1.5 text-xs font-semibold text-success">
        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
        Live from KrishiHaat
      </p>
      <h3 className="mt-1.5 break-words text-base font-semibold leading-snug">{batch.title}</h3>
      <p className="text-sm text-base-content/70">
        {batch.farmName}, {batch.district}
      </p>

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-xs text-base-content/70">{detail.label}</dt>
            <dd className={`font-semibold ${detail.value === "Sold out" ? "text-error" : ""}`}>{detail.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
};

export default AssistantBatchCard;

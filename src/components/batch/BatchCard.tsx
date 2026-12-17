"use client";

import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import { getOrderBlock } from "@/lib/batch";
import { formatDate, formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";
import BatchImage from "./BatchImage";
import BatchStatusBadge from "./BatchStatusBadge";

// One batch in a grid (home page and marketplace). Every card has the same height:
// the photo has a fixed shape, the title always keeps room for two lines and the button sits at the bottom.
const BatchCard = ({ batch }: { batch: Batch }) => {
  const { language, t } = useLanguage();
  const isBlocked = Boolean(getOrderBlock(batch));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        <div className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${isBlocked ? "grayscale" : ""}`}>
          <BatchImage src={batch.image} alt={batch.cropName} />
        </div>
        <span className="badge absolute left-3 top-3 border-0 bg-base-100/95 font-medium text-base-content">
          {t.common.categories[batch.category] ?? batch.category}
        </span>
        <div className="absolute right-3 top-3">
          <BatchStatusBadge batch={batch} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold text-secondary">{batch.cropName}</p>
        <h3 className="mt-1 line-clamp-2 min-h-14 text-xl font-semibold leading-7">
          <Link href={`/batches/${batch._id}`} className="rounded-field hover:text-primary">
            {batch.title}
          </Link>
        </h3>

        <ul className="mt-3 space-y-1.5 text-sm text-base-content/75">
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {batch.farmName}, {t.common.districts[batch.district] ?? batch.district}
            </span>
          </li>
          <li className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.batches.harvestOn(formatDate(batch.harvestDate, language))}
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="font-display text-2xl font-semibold text-primary">
              {formatTaka(batch.pricePerKg)}
              <span className="font-sans text-sm font-normal text-base-content/70"> / {t.common.kg}</span>
            </p>
            <p className="text-sm text-base-content/75">
              {batch.availableKg === 0 ? t.batches.noStockLeft : t.batches.left(formatKg(batch.availableKg, language))} ·{" "}
              {t.batches.min(formatKg(batch.minOrderKg, language))}
            </p>
          </div>
          <Link
            href={`/batches/${batch._id}`}
            aria-label={t.batches.viewDetails(batch.title)}
            className="btn btn-primary btn-sm shrink-0"
          >
            {t.batches.details}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BatchCard;

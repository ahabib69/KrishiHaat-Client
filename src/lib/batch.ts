import { DISTRICTS } from "@/lib/districts";
import { toDateInputValue } from "@/lib/format";
import type { Batch, BatchFilters } from "@/types/batch";

// Same categories as the server (crop.interface.ts)
export const CATEGORIES = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"];

// The values GET /api/batches accepts in ?sort=. Without a value the newest batch comes first.
// Their labels are in the dictionary (batches.sort); the empty value is listed there as "newest".
export const SORT_OPTIONS = ["", "price-asc", "price-desc", "harvest-asc"];

export const BATCHES_PER_PAGE = 9;

// Reads the filters from the URL. Anything the server would reject (a category that does not
// exist, page=abc) is dropped, so a hand-edited or old link still opens the marketplace.
export const readBatchFilters = (params: Pick<URLSearchParams, "get">): BatchFilters => {
  const category = params.get("category") ?? "";
  const district = params.get("district") ?? "";
  const sort = params.get("sort") ?? "";
  const page = Number(params.get("page"));

  return {
    search: (params.get("search") ?? "").trim().slice(0, 100),
    category: CATEGORIES.includes(category) ? category : "",
    district: DISTRICTS.includes(district) ? district : "",
    sort: SORT_OPTIONS.includes(sort) ? sort : "",
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
};

// Turns the filters back into a query string. Empty filters and page 1 are left out to keep the URL short.
export const buildBatchQuery = (filters: BatchFilters) => {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.category) params.set("category", filters.category);
  if (filters.district) params.set("district", filters.district);
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));

  return params.toString();
};

export const getBatchesHref = (filters: BatchFilters) => {
  const query = buildBatchQuery(filters);

  return query ? `/batches?${query}` : "/batches";
};

export type OrderBlock =
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "no-date"
  | "harvest-passed"
  | "sold-out"
  | "below-minimum";

// Why a batch cannot be ordered right now, or null when it can. The label and the sentence
// for each reason are in the dictionary (batches.blockLabels and batches.blockMessages).
// These are the same rules the server uses in POST /api/orders. The server checks them again
// when the order is placed, so this only decides what the page shows.
export const getOrderBlock = (batch: Batch): OrderBlock | null => {
  if (batch.status !== "open") {
    return batch.status;
  }

  const harvestTime = new Date(batch.harvestDate || "").getTime();

  if (Number.isNaN(harvestTime)) {
    return "no-date";
  }

  if (harvestTime < Date.now()) {
    return "harvest-passed";
  }

  if (batch.availableKg === 0) {
    return "sold-out";
  }

  if (batch.availableKg < batch.minOrderKg) {
    return "below-minimum";
  }

  return null;
};

// In the order a batch moves through them. Their labels are in the dictionary (status.batch).
export const BATCH_STATUSES: Batch["status"][] = ["open", "dispatched", "delivered", "cancelled"];

// The first harvest date an operator can pick: tomorrow. The server wants a date that is still ahead.
export const getEarliestHarvestDate = () => {
  const oneDay = 24 * 60 * 60 * 1000;

  return toDateInputValue(new Date(Date.now() + oneDay));
};

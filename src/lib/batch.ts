import { DISTRICTS } from "@/lib/districts";
import { toDateInputValue } from "@/lib/format";
import type { Batch, BatchFilters } from "@/types/batch";

// Same categories as the server (crop.interface.ts)
export const CATEGORIES = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"];

// The values GET /api/batches accepts in ?sort=. Without a value the newest batch comes first.
export const SORT_OPTIONS = [
  { value: "", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "harvest-asc", label: "Earliest harvest" },
];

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
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? sort : "",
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

// Why a batch cannot be ordered right now, or null when it can.
// These are the same rules the server uses in POST /api/orders. The server checks them again
// when the order is placed, so this only decides what the page shows.
export const getOrderBlock = (batch: Batch) => {
  if (batch.status === "dispatched") {
    return { label: "Dispatched", message: "This batch has already been dispatched, so ordering is closed." };
  }

  if (batch.status === "delivered") {
    return { label: "Delivered", message: "This batch has been delivered. Ordering is closed." };
  }

  if (batch.status === "cancelled") {
    return { label: "Cancelled", message: "This batch was cancelled. Ordering is closed." };
  }

  const harvestTime = new Date(batch.harvestDate || "").getTime();

  if (Number.isNaN(harvestTime)) {
    return { label: "Ordering closed", message: "This batch has no valid harvest date, so it cannot be ordered." };
  }

  if (harvestTime < Date.now()) {
    return { label: "Ordering closed", message: "The harvest date of this batch has passed. Ordering is closed." };
  }

  if (batch.availableKg === 0) {
    return { label: "Sold out", message: "Every kilogram of this batch has been reserved." };
  }

  if (batch.availableKg < batch.minOrderKg) {
    return {
      label: "Ordering closed",
      message: `Only ${batch.availableKg} kg is left, which is less than the minimum order of ${batch.minOrderKg} kg.`,
    };
  }

  return null;
};

export const BATCH_STATUS_LABELS: Record<Batch["status"], string> = {
  open: "Open",
  dispatched: "Dispatched",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

// The first harvest date an operator can pick: tomorrow. The server wants a date that is still ahead.
export const getEarliestHarvestDate = () => {
  const oneDay = 24 * 60 * 60 * 1000;

  return toDateInputValue(new Date(Date.now() + oneDay));
};

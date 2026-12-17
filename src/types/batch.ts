export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

// A batch document as returned by GET /api/batches and GET /api/batches/:id
export type Batch = {
  _id: string;
  cropId: string;
  cropName: string;
  category: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  operatorName: string;
  // Only in the answers for the admin and for the operator who owns the batch
  operatorEmail?: string;
  farmName: string;
  createdAt: string;
};

// The whole answer of GET /api/batches: the list and the page numbers sit next to each other
export type BatchListResponse = {
  batches: Batch[];
  total: number;
  page: number;
  totalPages: number;
};

// What the user picked on the marketplace page. The names are the query names of GET /api/batches.
export type BatchFilters = {
  search: string;
  category: string;
  district: string;
  sort: string;
  page: number;
};

// A crop from GET /api/crops
export type Crop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  // An inactive crop is hidden from the catalog and cannot be used for a new batch
  isActive: boolean;
};

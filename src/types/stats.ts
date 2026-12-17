import type { BatchStatus } from "./batch";

// GET /api/user/stats
export type UserStats = {
  paidOrders: number;
  kgOrdered: number;
  totalSpent: number;
  // Paid orders that are confirmed or on the way
  upcomingOrders: number;
  refundPending: number;
};

// GET /api/operator/stats
export type OperatorStats = {
  totalBatches: number;
  openBatches: number;
  kgSold: number;
  revenue: number;
  // The five batches that earned the most
  salesByBatch: { batchId: string; title: string; kgSold: number; revenue: number }[];
};

// GET /api/admin/stats
export type AdminStats = {
  totalUsers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBatches: number;
  paidOrders: number;
  totalKgSold: number;
  totalRevenue: number;
  batchesByStatus: { status: BatchStatus; count: number }[];
  revenueByCategory: { category: string; revenue: number; kgSold: number }[];
};

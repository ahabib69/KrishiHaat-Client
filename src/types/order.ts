export type OrderStatus = "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled";

export type PaymentStatus = "unpaid" | "paid" | "refund_pending";

// An order document as returned by the API (GET /api/orders/my, /api/orders/my/:tranId
// and, for the operator of a batch, GET /api/batches/:id/orders)
export type Order = {
  _id: string;
  batchId: string;
  // Copied from the batch when the order was placed
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  tranId: string;
  createdAt: string;
};

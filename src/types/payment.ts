// What SSLCommerz said about a payment. VALID means the payment was verified by the server.
export type PaymentResult = "VALID" | "FAILED" | "CANCELLED";

// A payment document as returned by GET /api/payments/my and GET /api/admin/payments
export type Payment = {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  amount: number;
  currency: string;
  status: PaymentResult;
  // The method the buyer paid with, for example "BKASH-BKash". Empty when the payment was not completed.
  cardType: string;
  buyerEmail: string;
  // Only in the admin's answer
  operatorEmail?: string;
  cropName: string;
  createdAt: string;
};

import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentResult from "@/components/payment/PaymentResult";

export const metadata: Metadata = {
  title: "Payment result",
};

// The server sends the buyer here when the payment was cancelled on the SSLCommerz page.
// The page loads the order from the API and shows what is saved there.
export default function PaymentCancelPage() {
  return (
    // PaymentResult reads ?tranId= from the URL, which needs a Suspense boundary
    <Suspense fallback={<div className="skeleton h-96 w-full" />}>
      <PaymentResult />
    </Suspense>
  );
}

// The page a buyer comes back to from the SSLCommerz payment page

export const payment = {
  // One message for each state of the saved order (see getResult in PaymentResult.tsx)
  results: {
    paid: {
      title: "Payment successful",
      text: "Your pre-order is confirmed. The farm will send it to you after the harvest.",
    },
    refund: {
      title: "Payment received, but the order could not be confirmed",
      text: "This batch is no longer available, so your order was cancelled. Your payment is marked for a refund and the KrishiHaat team will contact you about it.",
    },
    failed: {
      title: "Payment failed",
      text: "The payment did not go through, so this order is not confirmed and nothing was reserved. You can place the order again.",
    },
    cancelled: {
      title: "Payment cancelled",
      text: "The payment was cancelled, so this order is not confirmed and nothing was reserved.",
    },
    waiting: {
      title: "Payment not confirmed yet",
      text: "We have not received a confirmed payment for this order. If you have just paid, wait a moment and check again.",
    },
  },

  notFoundTitle: "We could not find this order",
  notFoundText:
    "The link has no valid transaction ID, or the order belongs to another account. Your orders are listed in your dashboard.",
  loginTitle: "Log in to see your order",
  loginText:
    "Your login has ended while you were on the payment page. Log in again to see the result of this payment.",
  login: "Log in",
  errorTitle: "We could not load this order",
  errorText:
    "Something went wrong while loading the result. Your payment is not affected by this. Please try again.",
  loading: "Loading the payment result",
  checkAgain: "Check again",
  goToDashboard: "Go to dashboard",
  backToHome: "Back to home",

  // The order details under the message
  batch: "Batch",
  farm: "Farm / group",
  quantity: "Quantity",
  total: "Total (with delivery)",
  order: "Order",
  payment: "Payment",
};

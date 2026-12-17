// Text of the buyer's dashboard: the overview, My orders and My payments

export const buyer = {
  yourNumbers: "Your numbers",
  numbersError: "We could not load your numbers",
  paidOrders: "Paid orders",
  kgOrdered: "Kilograms ordered",
  totalSpent: "Total spent",
  totalSpentHint: "Delivery charges included",
  upcoming: "Upcoming deliveries",
  upcomingHint: "Confirmed or on the way",
  refundWaiting: (count: number) =>
    count === 1 ? "1 order is waiting for a refund." : `${count} orders are waiting for a refund.`,
  // "... See My orders." with the two words in the middle as a link
  refundBefore: "The KrishiHaat team will contact you about it. See",
  refundAfter: ".",
  myOrders: "My orders",
  recentOrders: "Recent orders",
  seeAll: (count: number) => `See all ${count} orders`,

  loadingOrders: "Loading your orders",
  ordersError: "We could not load your orders",
  noOrdersTitle: "You have not ordered anything yet",
  noOrdersShort: "Pick a harvest batch, choose how many kilograms you want and pay online.",
  noOrdersText:
    "Pick a harvest batch, choose how many kilograms you want and pay online. Your orders will be listed here.",
  orderList: "Order list",
  show: "Show",
  allOrders: "All orders",
  showing: (shown: number, total: number) => `Showing ${shown} of ${total} ${total === 1 ? "order" : "orders"}`,
  noStatusTitle: "No orders with this status",
  noStatusText: "Choose another status to see your other orders.",
  showAll: "Show all orders",
  ordersLabel: "Orders",

  // One sentence under every order that tells the buyer where it stands
  notes: {
    refund:
      "You paid for this order, but the batch could not supply it, so the order was cancelled. Your payment is marked for a refund and the KrishiHaat team will contact you about it. The refund has not been sent yet.",
    pending: "The payment for this order was not finished. Nothing is reserved until a payment is verified.",
    confirmed: (harvestDate: string) => `Paid and reserved. The farm sends it after the harvest on ${harvestDate}.`,
    dispatched: "The farm has dispatched this batch. Your order is on the way.",
    delivered: "This order was delivered.",
    failed: "The payment did not go through, so nothing was reserved.",
    cancelled: "The payment was cancelled, so nothing was reserved.",
  },
  quantity: "Quantity",
  deliveryCharge: "Delivery charge",
  total: "Total",
  harvestDate: "Harvest date",
  orderedOn: "Ordered on",
  deliverTo: "Deliver to",
  cropFromFarm: (crop: string, farm: string) => `${crop} from ${farm}`,

  loadingPayments: "Loading your payments",
  paymentsError: "We could not load your payments",
  noPaymentsTitle: "No payments yet",
  noPaymentsText:
    "A record appears here every time a payment for one of your orders is verified, fails or is cancelled.",
  // "... in My orders." with the two words in the middle as a link
  paymentsNoteBefore:
    "“Verified” means SSLCommerz confirmed the payment to KrishiHaat. If an order was cancelled after a verified payment, it is marked “Refund pending” in",
  paymentsNoteAfter: ".",
};

// The marketplace (/batches), one batch (/batches/[id]) and the pre-order form

export const batches = {
  eyebrow: "Marketplace",
  title: "Browse harvest batches",
  intro:
    "Every batch below is open for pre-order. Search by batch title or crop, filter by category and district, and sort by price or harvest date.",
  loading: "Loading batches",
  loadError: "We could not load the batches",
  noMatchTitle: "No batches match your search",
  noMatchText: "Try another word, or remove a filter to see more of the harvest.",
  noOpenTitle: "No batches are open right now",
  noOpenText: "Operators add new batches as each harvest gets closer. Please check again soon.",
  clearFilters: "Clear filters",
  noPageTitle: (page: number) => `There is no page ${page}`,
  pageCount: (pages: number) => `These results have ${pages} ${pages === 1 ? "page" : "pages"}.`,
  goToFirstPage: "Go to the first page",
  showing: (first: number, last: number, total: number) =>
    `Showing ${first}–${last} of ${total} ${total === 1 ? "batch" : "batches"}`,

  // Search and filters
  searchAndFilters: "Search and filters",
  search: "Search",
  searchPlaceholder: "Batch title or crop, e.g. mango",
  category: "Category",
  allCategories: "All categories",
  district: "District",
  allDistricts: "All districts",
  sortBy: "Sort by",
  // One label for every value of ?sort= (lib/batch.ts). "newest" is the order without a value.
  sort: {
    newest: "Newest first",
    "price-asc": "Price: low to high",
    "price-desc": "Price: high to low",
    "harvest-asc": "Earliest harvest",
  } as Record<string, string>,
  showingFor: "Showing results for:",

  // Page numbers
  pages: "Pages",
  previous: "Previous",
  next: "Next",
  page: (number: number) => `Page ${number}`,

  // One card
  harvestOn: (date: string) => `Harvest on ${date}`,
  noStockLeft: "No stock left",
  left: (kg: string) => `${kg} left`,
  min: (kg: string) => `min ${kg}`,
  viewDetails: (title: string) => `View details of ${title}`,
  details: "Details",

  // The badge of a batch: open, or the reason it cannot be ordered (see getOrderBlock in lib/batch.ts)
  openForPreOrder: "Open for pre-order",
  blockLabels: {
    dispatched: "Dispatched",
    delivered: "Delivered",
    cancelled: "Cancelled",
    "no-date": "Ordering closed",
    "harvest-passed": "Ordering closed",
    "sold-out": "Sold out",
    "below-minimum": "Ordering closed",
  },
  blockMessages: {
    dispatched: "This batch has already been dispatched, so ordering is closed.",
    delivered: "This batch has been delivered. Ordering is closed.",
    cancelled: "This batch was cancelled. Ordering is closed.",
    "no-date": "This batch has no valid harvest date, so it cannot be ordered.",
    "harvest-passed": "The harvest date of this batch has passed. Ordering is closed.",
    "sold-out": "Every kilogram of this batch has been reserved.",
  },
  belowMinimum: (availableKg: number, minOrderKg: number) =>
    `Only ${availableKg} kg is left, which is less than the minimum order of ${minOrderKg} kg.`,

  // One batch
  notFoundTitle: "Batch not found",
  notFoundText: "This batch does not exist or the link is wrong. It may have been removed by its operator.",
  browseAll: "Browse all batches",
  loadOneError: "We could not load this batch",
  loadingOne: "Loading the batch",
  breadcrumb: "Breadcrumb",
  home: "Home",
  batchesCrumb: "Batches",
  fromFarm: (crop: string, farm: string, district: string) => `${crop} from ${farm}, ${district}`,
  aboutBatch: "About this batch",
  batchDetails: "Batch details",
  facts: {
    crop: "Crop",
    category: "Category",
    farm: "Farm / group",
    operator: "Operator",
    district: "District",
    harvestDate: "Harvest date",
    pricePerKg: "Price per kg",
    minOrder: "Minimum order",
    availableStock: "Available stock",
    deliveryCharge: "Delivery charge",
    batchStatus: "Batch status",
  },
  stockOf: (available: string, total: string) => `${available} of ${total}`,
  perOrder: (amount: string) => `${amount} per order`,
  reserved: (kg: string) => `${kg} reserved`,

  // The box with the price next to a batch
  panel: {
    label: "Pre-order",
    perKg: "per kg",
    summary: (minOrder: string, delivery: string) => `Minimum order ${minOrder} · Delivery ${delivery} per order`,
    seeOther: "See other batches",
    checkingLogin: "Checking your login",
    loginTitle: "Log in to pre-order",
    buyerCan: (minOrder: string, available: string) =>
      `With a buyer account you can reserve from ${minOrder} up to ${available} of this batch.`,
    loginToOrder: "Log in to order",
    onlyBuyers: "Only buyers can place orders",
    loggedInAs: {
      admin: "You are logged in as an admin. You can browse every batch, but orders are placed from a buyer account.",
      operator:
        "You are logged in as an operator. You can browse every batch, but orders are placed from a buyer account.",
    },
  },

  // The pre-order form of a buyer
  form: {
    title: "Pre-order this batch",
    quantity: "Quantity (kg)",
    quantityHint: (minOrder: string, available: string) => `Whole kilograms, from ${minOrder} to ${available}`,
    quantityMissing: "Enter how many kilograms you want",
    quantityWhole: "Quantity must be a whole number of kilograms",
    quantityMin: (minOrderKg: number) => `The minimum order for this batch is ${minOrderKg} kg`,
    quantityMax: (availableKg: number) => `Only ${availableKg} kg is left in this batch`,
    phone: "Mobile number",
    phoneRequired: "Mobile number is required",
    phoneInvalid: "Enter a valid Bangladeshi mobile number, like 01712345678",
    address: "Delivery address",
    addressPlaceholder: "House, road, area",
    addressRequired: "Delivery address is required",
    addressShort: "Please write the full address (at least 10 characters)",
    addressLong: "The address can be at most 200 characters",
    district: "Delivery district",
    districtRequired: "Choose the district for delivery",
    chooseDistrict: "Choose a district",
    estimatedCost: "Estimated cost",
    deliveryCharge: "Delivery charge",
    estimatedTotal: "Estimated total",
    estimateNote:
      "This is an estimate. The amount you pay is calculated by KrishiHaat from the current price when the order is placed, and shown on the payment page.",
    noGateway: "The payment page could not be opened. Please try again.",
    orderCreated: "Order created. Taking you to the payment page...",
    noConnection: "Could not reach KrishiHaat. Please check your internet connection and try again.",
    fixFields: "Please correct the marked fields and try again.",
    loginExpired: "Your login has expired. Please log in again to place this order.",
    openingPayment: "Opening the payment page...",
    placing: "Placing your order...",
    submit: "Place order and pay",
    payNote: "You pay on the SSLCommerz payment page. Your kilograms are reserved once the payment is verified.",
  },
};

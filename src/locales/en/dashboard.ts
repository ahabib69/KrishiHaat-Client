// Text of the pieces every dashboard shares: the page headings, the menu, the account box and the profile form

export type DashboardPage =
  | "profile"
  | "buyer"
  | "orders"
  | "payments"
  | "operator"
  | "addBatch"
  | "myBatches"
  | "manageBatch"
  | "admin"
  | "adminBatches"
  | "crops"
  | "transactions"
  | "users";

type PageText = {
  eyebrow: string;
  title: string;
  text?: string;
  // The label of the button on the right of the heading, on the pages that have one
  action?: string;
};

const pages: Record<DashboardPage, PageText> = {
  profile: {
    eyebrow: "Account",
    title: "Your profile",
    text: "These details are used for your orders and shown to the people you trade with.",
  },
  buyer: {
    eyebrow: "Buyer",
    title: "Buyer dashboard",
    text: "Your pre-orders at a glance: what you have paid for and what is still on the way.",
    action: "Browse batches",
  },
  orders: {
    eyebrow: "Buyer",
    title: "My orders",
    text: "Every order you have placed, newest first, with the price and delivery details saved at that moment.",
  },
  payments: {
    eyebrow: "Buyer",
    title: "My payments",
    text: "One record for each payment attempt, as SSLCommerz reported it to KrishiHaat.",
  },
  operator: {
    eyebrow: "Operator",
    title: "Operator dashboard",
    text: "How your harvest batches are selling, counted from verified payments.",
    action: "Add a batch",
  },
  addBatch: {
    eyebrow: "Operator",
    title: "Add a batch",
    text: "Describe the harvest you want to sell. The batch opens for pre-order as soon as it is saved.",
  },
  myBatches: {
    eyebrow: "Operator",
    title: "My batches",
    text: "Every batch you created, with how much of it is sold. Open a batch to edit it, change its status or see its orders.",
    action: "Add a batch",
  },
  manageBatch: {
    eyebrow: "Operator",
    title: "Manage batch",
  },
  admin: {
    eyebrow: "Admin",
    title: "Admin dashboard",
    text: "Accounts, batches and sales of the whole marketplace, counted from the database.",
  },
  adminBatches: {
    eyebrow: "Admin",
    title: "All batches",
    text: "Every batch of every operator, whatever its status.",
  },
  crops: {
    eyebrow: "Admin",
    title: "Crops",
    text: "The crop catalog operators choose from when they create a batch.",
  },
  transactions: {
    eyebrow: "Admin",
    title: "Transactions",
    text: "Every payment record, as SSLCommerz reported it to KrishiHaat.",
  },
  users: {
    eyebrow: "Admin",
    title: "Users",
    text: "Every account on KrishiHaat. Verify a new operator before they can create batches.",
  },
};

export const dashboard = {
  opening: "Opening your dashboard...",
  pages,

  nav: {
    label: "Dashboard",
    overview: "Overview",
    myOrders: "My orders",
    payments: "Payments",
    addBatch: "Add batch",
    myBatches: "My batches",
    users: "Users",
    crops: "Crops",
    batches: "Batches",
    transactions: "Transactions",
    assistant: "Harvest Assistant",
    profile: "Profile",
  },

  guard: {
    noAccess: "You do not have access to that page",
    checkFailed: "We could not check your login. Please check your connection.",
    checking: "Checking your login...",
  },

  loadingNumbers: "Loading the numbers",

  account: {
    loading: "Loading your account",
    title: "Your account",
    editProfile: "Edit profile",
    name: "Name",
    email: "Email",
    phone: "Phone",
    district: "District",
    farm: "Farm / group",
    memberSince: "Member since",
    notAdded: "Not added yet",
  },

  verification: {
    waiting: "Your account is waiting for admin verification. You can create batches after you are verified.",
    verified: "Your farm is verified by the KrishiHaat team.",
  },

  paymentsTable: {
    label: "Payments",
    date: "Date",
    transactionId: "Transaction ID",
    crop: "Crop",
    buyer: "Buyer",
    operator: "Operator",
    paidWith: "Paid with",
    amount: "Amount",
    result: "Result",
  },

  profile: {
    loading: "Loading your profile",
    loadError: "We could not load your profile",
    roleNames: { user: "Buyer", operator: "Farmer / Operator", admin: "Admin" },
    verified: "Verified",
    waiting: "Waiting for verification",
    fixedNote: "Your email address and account type cannot be changed here.",
    fullName: "Full name",
    fullNameShort: "Full name must be at least 2 characters",
    phone: "Phone",
    phoneHint: "The operator calls this number about your delivery",
    phoneInvalid: "Enter a valid 11-digit phone number (01XXXXXXXXX)",
    district: "District",
    notChosen: "Not chosen",
    farmName: "Farm / group name",
    farmNameShort: "Farm or group name must be at least 2 characters",
    farmNameLong: "Farm or group name can be at most 100 characters",
    address: "Address",
    addressHint: "House, road and area. At most 200 characters.",
    addressLong: "Address can be at most 200 characters",
    photo: "Photo link",
    photoHint: "Optional. The web address of your photo, starting with https://",
    photoInvalid: "Enter a full photo link, starting with https://",
    saveFailed: "Your profile could not be saved. Please try again.",
    saved: "Profile saved",
    save: "Save profile",
  },
};

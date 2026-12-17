// Text that is used on more than one page: the navbar, the footer, statuses and small shared pieces

export const common = {
  skipToContent: "Skip to content",
  tryAgain: "Try again",
  cancel: "Cancel",
  close: "Close",
  genericError: "Something went wrong. Please try again.",
  noConnection: "Could not reach KrishiHaat. Please check your internet connection.",
  couldNotLoad: "We could not load this",
  dateNotAvailable: "Date not available",
  kg: "kg",
  browseBatches: "Browse batches",
  goToHomePage: "Go to the home page",
  downloadInvoice: "Download invoice",
  invoiceFailed: "The invoice could not be downloaded. Please try again.",
  transactionId: "Transaction ID",

  // Names that come from the API in English. Only the Bangla dictionary has to translate them;
  // a name that is not listed here is shown as the API sent it.
  categories: {} as Record<string, string>,
  districts: {} as Record<string, string>,
};

export const nav = {
  mainLabel: "Main",
  homeLabel: "KrishiHaat home",
  home: "Home",
  browseBatches: "Browse Batches",
  about: "About",
  assistant: "Harvest Assistant",
  dashboard: "Dashboard",
  login: "Log in",
  register: "Register",
  logout: "Log out",
  logoutFailed: "Could not log out. Please try again.",
  loggedOut: "You have logged out",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  roles: { user: "Buyer", operator: "Operator", admin: "Admin" } as Record<string, string>,
  switchToDark: "Switch to dark theme",
  switchToLight: "Switch to light theme",
  // The name of the language the button switches to, written in that language
  otherLanguage: "বাংলা",
};

export const footer = {
  about:
    "A farm-to-home marketplace where families pre-order the coming harvest in kilograms, directly from farmer groups across Bangladesh.",
  socialLabel: "Social media",
  onFacebook: "KrishiHaat on Facebook",
  onX: "KrishiHaat on X",
  onYoutube: "KrishiHaat on YouTube",
  explore: "Explore",
  home: "Home",
  browseBatches: "Browse batches",
  earliestHarvests: "Earliest harvests",
  aboutKrishiHaat: "About KrishiHaat",
  categories: "Categories",
  account: "Account",
  login: "Log in",
  createAccount: "Create an account",
  myDashboard: "My dashboard",
  assistant: "Harvest Assistant",
  contact: "Contact",
  copyright: (year: number) => `© ${year} KrishiHaat. All rights reserved.`,
  prices: "Prices are in Bangladeshi taka (BDT). Online payment by SSLCommerz.",
};

// One label for every order, payment and batch status, so a status reads the same on every page
export const status = {
  order: {
    pending: "Pending",
    confirmed: "Confirmed",
    dispatched: "Dispatched",
    delivered: "Delivered",
    failed: "Failed",
    cancelled: "Cancelled",
  },
  payment: {
    unpaid: "Unpaid",
    paid: "Paid",
    refund_pending: "Refund pending",
  },
  // What SSLCommerz said about one payment attempt
  result: {
    VALID: "Verified",
    FAILED: "Failed",
    CANCELLED: "Cancelled",
  },
  batch: {
    open: "Open",
    dispatched: "Dispatched",
    delivered: "Delivered",
    cancelled: "Cancelled",
  },
};

export const notFound = {
  title: "Nothing grows on this page",
  text: "The page you are looking for does not exist or has been moved. The harvest is this way:",
};

export const errorPage = {
  title: "Something went wrong",
  text: "This page could not be shown. Please try again. If it keeps happening, go back to the home page.",
};

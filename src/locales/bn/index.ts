import type { Dictionary } from "../en";
import { about } from "./about";
import { assistant } from "./assistant";
import { admin } from "./admin";
import { auth } from "./auth";
import { batches } from "./batches";
import { buyer } from "./buyer";
import { common, errorPage, footer, nav, notFound, status } from "./common";
import { dashboard } from "./dashboard";
import { home } from "./home";
import { payment } from "./payment";
import { operator } from "./operator";

// The Bangla text of the whole site, in the same shape as the English one
export const bn: Dictionary = {
  common,
  nav,
  footer,
  status,
  notFound,
  errorPage,
  home,
  about,
  auth,
  batches,
  payment,
  dashboard,
  buyer,
  admin,
  operator,
  assistant,
};

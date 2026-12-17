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

// The English text of the whole site, one file per area
export const en = {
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

export type Dictionary = typeof en;

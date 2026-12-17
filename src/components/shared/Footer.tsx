import { cacheLife } from "next/cache";
import FooterContent from "./FooterContent";

// The year of the copyright line. Next.js keeps the answer and asks again once a day,
// so the footer changes after New Year without a new build.
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
};

const Footer = async () => {
  const year = await getCurrentYear();

  return <FooterContent year={year} />;
};

export default Footer;

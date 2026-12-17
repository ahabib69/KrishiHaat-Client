import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description: "What KrishiHaat is, the problem it solves and how harvest pre-orders work.",
};

export default function AboutPage() {
  return <AboutContent />;
}

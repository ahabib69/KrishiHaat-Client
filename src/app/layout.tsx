import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// Fraunces for headings, DM Sans for everything else
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "KrishiHaat | Farm-to-Home Harvest Pre-Order",
    template: "%s | KrishiHaat",
  },
  description:
    "Pre-order this season's harvest in kilograms, straight from verified farmer groups across Bangladesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="krishihaat"
      className={`${fraunces.variable} ${dmSans.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-base-100 font-sans text-base-content">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}

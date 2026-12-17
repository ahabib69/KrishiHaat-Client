import type { Metadata } from "next";
import { Fraunces, DM_Sans, Hind_Siliguri } from "next/font/google";
import { Suspense } from "react";
import AppToaster from "@/components/shared/AppToaster";
import FlashToast from "@/components/shared/FlashToast";
import Footer from "@/components/shared/Footer";
import Navbar, { NavbarFallback } from "@/components/shared/Navbar";
import { THEME_KEY } from "@/lib/theme";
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

// Only for the taka sign (৳). The two fonts above do not have it, and without a Bengali font
// on the device the price would start with an empty box. Downloaded only on pages that show a price.
const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["500", "600"],
  preload: false,
});

// Runs before the page is drawn, so a visitor who chose the dark theme never sees a flash of the
// light one. It is fixed text written here, nothing from a visitor or the database goes into it.
const preferenceScript = `try {
  if (localStorage.getItem("${THEME_KEY}") === "dark") {
    document.documentElement.setAttribute("data-theme", "krishihaat-dark");
  }
} catch (error) {}`;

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
    // suppressHydrationWarning: the script below may change data-theme before React starts
    <html
      lang="en"
      data-theme="krishihaat"
      className={`${fraunces.variable} ${dmSans.variable} ${hindSiliguri.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-base-100 font-sans text-base-content">
        <a href="#main-content" className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
          Skip to content
        </a>
        {/* The navbar reads the address of the page, which is only known at request time on /batches/[id] */}
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <div id="main-content" className="flex flex-1 flex-col">
          {children}
        </div>
        <Footer />
        <AppToaster />
        <FlashToast />
      </body>
    </html>
  );
}

"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { authClient } from "@/lib/auth-client";
import DashboardNav from "./DashboardNav";

// Shared frame of every dashboard page (the menu next to the page) with the "are you logged in?" check.
// It waits until the session has loaded before deciding anything, so reloading a private page
// never sends a logged-in user to the login page.
const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending, error } = authClient.useSession();
  const wasLoggedIn = useRef(false);

  useEffect(() => {
    if (isPending || error) {
      return;
    }

    if (session) {
      wasLoggedIn.current = true;
      return;
    }

    if (wasLoggedIn.current) {
      // Logged out while this page was open (the navbar button, or another tab): go home
      router.replace("/");
    } else {
      // The cookie was there (proxy.ts let the request in) but the session is expired or deleted
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, error, session, pathname, router]);

  return (
    <div className="container-page flex-1 py-6 lg:py-10">
      <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
        <DashboardNav />
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default DashboardShell;

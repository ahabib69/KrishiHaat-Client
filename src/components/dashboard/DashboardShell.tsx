"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { authClient } from "@/lib/auth-client";

// Shared frame of every dashboard page with the "are you logged in?" check.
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

  return <main className="container-page flex-1 py-8 lg:py-10">{children}</main>;
};

export default DashboardShell;

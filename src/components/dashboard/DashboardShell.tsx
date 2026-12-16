"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { clearAccessToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { clearSavedChat } from "@/lib/chatStorage";
import DashboardTopbar from "./DashboardTopbar";

// Shared frame of every dashboard page: top bar, logout, and the "are you logged in?" check.
// It waits until the session has loaded before deciding anything, so reloading a private page
// never sends a logged-in user to the login page.
const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending, error } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    // While logging out, handleLogout decides where to go
    if (isPending || error || isLoggingOut) {
      return;
    }

    // The cookie was there (proxy.ts let the request in) but the session is expired or deleted
    if (!session) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, error, isLoggingOut, session, pathname, router]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const { error: logoutError } = await authClient.signOut();

    if (logoutError) {
      toast.error("Could not log out. Please try again.");
      setIsLoggingOut(false);
      return;
    }

    clearAccessToken();
    // The next person on this computer must not find the chat with the Harvest Assistant
    clearSavedChat();
    toast.success("You have logged out");
    router.replace("/");
  };

  return (
    <>
      <DashboardTopbar
        name={session?.user.name}
        role={session?.user.role}
        isLoggingOut={isLoggingOut}
        onLogout={handleLogout}
      />
      <main className="container-page flex-1 py-8 lg:py-10">{children}</main>
    </>
  );
};

export default DashboardShell;

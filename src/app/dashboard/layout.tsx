import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";

// DashboardShell reads the address of the page (for the menu and the login redirect). On the page
// of one batch that address is only known at request time, so the shell waits inside Suspense.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="container-page flex-1 py-6 lg:py-10" />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}

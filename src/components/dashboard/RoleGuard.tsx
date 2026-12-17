"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/routes";
import type { UserRole } from "@/types/user";

type RoleGuardProps = {
  // Leave the role out for a page every logged-in account may open (for example the Harvest Assistant)
  role?: UserRole;
  children: React.ReactNode;
};

// Shows a dashboard page only to the role it belongs to.
// A logged-in user with another role is sent to their own dashboard.
// This only controls what the browser shows: the Express API checks the token and role again.
const RoleGuard = ({ role, children }: RoleGuardProps) => {
  const router = useRouter();
  const { t } = useLanguage();
  const { data: session, isPending, error, refetch } = authClient.useSession();

  const userRole = session?.user.role;
  const isWrongRole = Boolean(role) && Boolean(userRole) && userRole !== role;

  useEffect(() => {
    if (isWrongRole) {
      toast.error(t.dashboard.guard.noAccess, { id: "wrong-role" });
      router.replace(getDashboardPath(userRole));
    }
  }, [isWrongRole, userRole, router, t]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p role="alert" className="text-lg font-medium">
          {t.dashboard.guard.checkFailed}
        </p>
        <button type="button" onClick={() => refetch()} className="btn btn-primary">
          {t.common.tryAgain}
        </button>
      </div>
    );
  }

  // Still loading, not logged in (DashboardShell redirects to login), or the wrong role
  if (isPending || !session || isWrongRole) {
    return (
      <div className="flex justify-center py-16" role="status">
        <span className="loading loading-spinner loading-lg text-primary" aria-hidden="true" />
        <span className="sr-only">{t.dashboard.guard.checking}</span>
      </div>
    );
  }

  return <>{children}</>;
};

export default RoleGuard;

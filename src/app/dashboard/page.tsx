"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/routes";

// /dashboard has no content of its own: it sends each user to the dashboard of their role
export default function DashboardPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { data: session } = authClient.useSession();
  const role = session?.user.role;

  useEffect(() => {
    if (role) {
      router.replace(getDashboardPath(role));
    }
  }, [role, router]);

  return (
    <div className="flex justify-center py-16" role="status">
      <span className="loading loading-spinner loading-lg text-primary" aria-hidden="true" />
      <span className="sr-only">{t.dashboard.opening}</span>
    </div>
  );
}

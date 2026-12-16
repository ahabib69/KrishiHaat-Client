import type { UserRole } from "@/types/user";

const dashboardPaths: Record<UserRole, string> = {
  user: "/dashboard/user",
  operator: "/dashboard/operator",
  admin: "/dashboard/admin",
};

export const getDashboardPath = (role?: string | null) => {
  return dashboardPaths[role as UserRole] ?? dashboardPaths.user;
};

// The ?redirect= value comes from the URL, so only accept a path inside our own site
export const getSafeRedirect = (redirect: string | null) => {
  if (!redirect || !redirect.startsWith("/") || redirect.startsWith("//") || redirect.includes("\\")) {
    return null;
  }

  return redirect;
};

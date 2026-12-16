import { LayoutDashboard, LogOut, Sprout } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/shared/Logo";
import { getDashboardPath } from "@/lib/routes";

type DashboardTopbarProps = {
  name?: string;
  role?: string;
  isLoggingOut: boolean;
  onLogout: () => void;
};

const roleLabels: Record<string, string> = {
  user: "Buyer",
  operator: "Operator",
  admin: "Admin",
};

const DashboardTopbar = ({ name, role, isLoggingOut, onLogout }: DashboardTopbarProps) => {
  return (
    <header className="border-b border-base-300 bg-base-100">
      <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
        <Link href="/" aria-label="KrishiHaat home">
          <Logo />
        </Link>

        {name && role && (
          <div className="flex items-center gap-2 sm:gap-3">
            {/* On a phone only the icons are shown, so the top bar stays on one line */}
            <nav aria-label="Dashboard" className="flex items-center">
              <Link href={getDashboardPath(role)} aria-label="Dashboard" className="btn btn-ghost btn-sm">
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                <span className="hidden md:inline">Dashboard</span>
              </Link>
              <Link href="/dashboard/assistant" aria-label="Harvest Assistant" className="btn btn-ghost btn-sm">
                <Sprout className="h-4 w-4" aria-hidden="true" />
                <span className="hidden md:inline">Harvest Assistant</span>
              </Link>
            </nav>

            <div className="hidden text-right leading-tight sm:block">
              <p className="max-w-40 truncate text-sm font-semibold">{name}</p>
              <p className="text-xs text-base-content/70">{roleLabels[role] ?? role}</p>
            </div>
            <button type="button" onClick={onLogout} disabled={isLoggingOut} className="btn btn-outline btn-sm">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Log out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardTopbar;

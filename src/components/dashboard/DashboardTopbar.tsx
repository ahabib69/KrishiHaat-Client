import { LogOut } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/shared/Logo";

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
          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="max-w-40 truncate text-sm font-semibold">{name}</p>
              <p className="text-xs text-base-content/70">{roleLabels[role] ?? role}</p>
            </div>
            <button type="button" onClick={onLogout} disabled={isLoggingOut} className="btn btn-outline btn-sm">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardTopbar;

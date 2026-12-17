"use client";

import {
  BadgeDollarSign,
  LayoutDashboard,
  MessagesSquare,
  PackageOpen,
  PlusCircle,
  Receipt,
  ShoppingBasket,
  Sprout,
  UserRound,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import type { Dictionary } from "@/locales/en";
import type { UserRole } from "@/types/user";

type NavLink = {
  href: string;
  // The name of the link in the dictionary (t.dashboard.nav)
  label: keyof Dictionary["dashboard"]["nav"];
  icon: LucideIcon;
};

// The first link of every role is its overview page
const roleLinks: Record<UserRole, NavLink[]> = {
  user: [
    { href: "/dashboard/user", label: "overview", icon: LayoutDashboard },
    { href: "/dashboard/user/orders", label: "myOrders", icon: ShoppingBasket },
    { href: "/dashboard/user/payments", label: "payments", icon: Receipt },
  ],
  operator: [
    { href: "/dashboard/operator", label: "overview", icon: LayoutDashboard },
    { href: "/dashboard/operator/add-batch", label: "addBatch", icon: PlusCircle },
    { href: "/dashboard/operator/my-batches", label: "myBatches", icon: PackageOpen },
  ],
  admin: [
    { href: "/dashboard/admin", label: "overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "users", icon: Users },
    { href: "/dashboard/admin/crops", label: "crops", icon: Sprout },
    { href: "/dashboard/admin/batches", label: "batches", icon: PackageOpen },
    { href: "/dashboard/admin/transactions", label: "transactions", icon: BadgeDollarSign },
  ],
};

// Every role has these two
const sharedLinks: NavLink[] = [
  { href: "/dashboard/assistant", label: "assistant", icon: MessagesSquare },
  { href: "/dashboard/profile", label: "profile", icon: UserRound },
];

// The menu of the dashboard: a column on the left of a wide screen, and one row that
// scrolls sideways on a phone or tablet. It only lists the pages of the logged-in role;
// RoleGuard and the API decide who may really open a page.
const DashboardNav = () => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { data: session } = authClient.useSession();

  const role = session?.user.role as UserRole | undefined;

  if (!role || !roleLinks[role]) {
    return <div className="skeleton h-11 w-full lg:h-72" aria-hidden="true" />;
  }

  const links = [...roleLinks[role], ...sharedLinks];
  const overviewHref = roleLinks[role][0].href;

  // "My batches" stays highlighted on the page of one batch. The overview only matches itself.
  const isActive = (href: string) => {
    return pathname === href || (href !== overviewHref && pathname.startsWith(`${href}/`));
  };

  return (
    <nav aria-label={t.dashboard.nav.label} className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:rounded-box lg:border lg:border-base-300 lg:p-2">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <Link
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`flex items-center gap-2 whitespace-nowrap rounded-field px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-primary text-primary-content"
                  : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
              }`}
            >
              <link.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.dashboard.nav[link.label]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DashboardNav;

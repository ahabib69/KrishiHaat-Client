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
import { authClient } from "@/lib/auth-client";
import type { UserRole } from "@/types/user";

type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

// The first link of every role is its overview page
const roleLinks: Record<UserRole, NavLink[]> = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/user/orders", label: "My orders", icon: ShoppingBasket },
    { href: "/dashboard/user/payments", label: "Payments", icon: Receipt },
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/operator/add-batch", label: "Add batch", icon: PlusCircle },
    { href: "/dashboard/operator/my-batches", label: "My batches", icon: PackageOpen },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/crops", label: "Crops", icon: Sprout },
    { href: "/dashboard/admin/batches", label: "Batches", icon: PackageOpen },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: BadgeDollarSign },
  ],
};

// Every role has these two
const sharedLinks: NavLink[] = [
  { href: "/dashboard/assistant", label: "Harvest Assistant", icon: MessagesSquare },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
];

// The menu of the dashboard: a column on the left of a wide screen, and one row that
// scrolls sideways on a phone or tablet. It only lists the pages of the logged-in role;
// RoleGuard and the API decide who may really open a page.
const DashboardNav = () => {
  const pathname = usePathname();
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
    <nav aria-label="Dashboard" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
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
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DashboardNav;

"use client";

import { LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { clearSavedChat } from "@/lib/chatStorage";
import { saveFlashMessage } from "@/lib/flash";
import { getDashboardPath } from "@/lib/routes";
import Logo from "./Logo";

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Browse Batches" },
  { href: "/about", label: "About" },
];

const roleBadges: Record<string, { label: string; className: string }> = {
  user: { label: "Buyer", className: "badge-primary" },
  operator: { label: "Operator", className: "badge-secondary" },
  admin: { label: "Admin", className: "badge-neutral" },
};

// The one navigation bar of the whole site. It stays at the top while the page scrolls.
const Navbar = () => {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const user = session?.user;
  const roleBadge = user ? (roleBadges[user.role] ?? { label: user.role, className: "badge-ghost" }) : null;

  // Logged-in accounts get two more links. Each role goes to its own dashboard.
  const links = user
    ? [
        ...publicLinks,
        { href: "/dashboard/assistant", label: "Harvest Assistant" },
        { href: getDashboardPath(user.role), label: "Dashboard" },
      ]
    : publicLinks;

  // "/batches/abc" still highlights "Browse Batches"
  const isActive = (href: string) => {
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const { error } = await authClient.signOut();

    if (error) {
      setIsLoggingOut(false);
      toast.error("Could not log out. Please try again.");
      return;
    }

    // The next person on this computer must not find the chat with the Harvest Assistant
    clearSavedChat();
    saveFlashMessage("You have logged out");
    // A full page load: the access token and the private pages kept in memory are gone with the old page
    window.location.replace("/");
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="KrishiHaat home" onClick={closeMenu} className="rounded-field">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`rounded-field px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {isPending && <span className="skeleton hidden h-9 w-44 lg:block" aria-hidden="true" />}

          {!isPending && !user && (
            <div className="hidden items-center gap-2 lg:flex">
              <Link href="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}

          {user && roleBadge && (
            <div className="hidden items-center gap-3 lg:flex">
              <div className="flex items-center gap-2" data-testid="navbar-user">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-content"
                  aria-hidden="true"
                >
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <div className="leading-tight">
                  <p className="max-w-36 truncate text-sm font-semibold">{user.name}</p>
                  <span className={`badge badge-sm ${roleBadge.className}`}>{roleBadge.label}</span>
                </div>
              </div>
              <button type="button" onClick={handleLogout} disabled={isLoggingOut} className="btn btn-outline btn-sm">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Log out
              </button>
            </div>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-square lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-menu" className="border-t border-base-300 bg-base-100 lg:hidden">
          <div className="container-page py-4">
            {user && roleBadge && (
              <div className="mb-3 flex items-center gap-3 rounded-box bg-base-200 p-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-content"
                  aria-hidden="true"
                >
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{user.name}</p>
                  <span className={`badge badge-sm ${roleBadge.className}`}>{roleBadge.label}</span>
                </div>
              </div>
            )}

            <nav aria-label="Main">
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`block rounded-field px-3 py-2.5 font-medium ${
                        isActive(link.href) ? "bg-primary/10 text-primary" : "hover:bg-base-200"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-4 border-t border-base-300 pt-4">
              {isPending && <span className="skeleton block h-10 w-full" aria-hidden="true" />}

              {!isPending && !user && (
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/login" onClick={closeMenu} className="btn btn-outline">
                    Log in
                  </Link>
                  <Link href="/register" onClick={closeMenu} className="btn btn-primary">
                    Register
                  </Link>
                </div>
              )}

              {user && (
                <button type="button" onClick={handleLogout} disabled={isLoggingOut} className="btn btn-outline w-full">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

// What the server sends before the navbar itself is ready: the same bar with only the logo,
// so the page below it does not jump
export const NavbarFallback = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95">
      <div className="container-page flex h-16 items-center">
        <Logo />
      </div>
    </header>
  );
};

export default Navbar;

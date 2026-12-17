"use client";

import { LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import { clearSavedChat } from "@/lib/chatStorage";
import { saveFlashMessage } from "@/lib/flash";
import { getDashboardPath } from "@/lib/routes";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import UserAvatar from "./UserAvatar";

const roleBadgeClasses: Record<string, string> = {
  user: "badge-primary",
  operator: "badge-secondary",
  admin: "badge-neutral",
};

// The one navigation bar of the whole site. It stays at the top while the page scrolls.
const Navbar = () => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { data: session, isPending } = authClient.useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const user = session?.user;
  const roleBadge = user
    ? { label: t.nav.roles[user.role] ?? user.role, className: roleBadgeClasses[user.role] ?? "badge-ghost" }
    : null;

  const publicLinks = [
    { href: "/", label: t.nav.home },
    { href: "/batches", label: t.nav.browseBatches },
    { href: "/about", label: t.nav.about },
  ];

  // Logged-in accounts get two more links. Each role goes to its own dashboard.
  const links = user
    ? [
        ...publicLinks,
        { href: "/dashboard/assistant", label: t.nav.assistant },
        { href: getDashboardPath(user.role), label: t.nav.dashboard },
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
      toast.error(t.nav.logoutFailed);
      return;
    }

    // The next person on this computer must not find the chat with the Harvest Assistant
    clearSavedChat();
    saveFlashMessage(t.nav.loggedOut);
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
      <div className="container-page flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link href="/" aria-label={t.nav.homeLabel} onClick={closeMenu} className="rounded-field">
          <Logo />
        </Link>

        <nav aria-label={t.nav.mainLabel} className="hidden lg:block">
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

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageToggle />
          <ThemeToggle />

          {isPending && <span className="skeleton hidden h-9 w-44 lg:block" aria-hidden="true" />}

          {!isPending && !user && (
            <div className="hidden items-center gap-2 lg:flex">
              <Link href="/login" className="btn btn-ghost btn-sm">
                {t.nav.login}
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                {t.nav.register}
              </Link>
            </div>
          )}

          {user && roleBadge && (
            <div className="hidden items-center gap-3 lg:flex">
              <div className="flex items-center gap-2" data-testid="navbar-user">
                <UserAvatar name={user.name} image={user.image} />
                <div className="leading-tight">
                  <p className="max-w-36 truncate text-sm font-semibold">{user.name}</p>
                  <span className={`badge badge-sm ${roleBadge.className}`}>{roleBadge.label}</span>
                </div>
              </div>
              <button type="button" onClick={handleLogout} disabled={isLoggingOut} className="btn btn-outline btn-sm">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {t.nav.logout}
              </button>
            </div>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-square lg:hidden"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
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
                <UserAvatar name={user.name} image={user.image} className="h-10 w-10" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{user.name}</p>
                  <span className={`badge badge-sm ${roleBadge.className}`}>{roleBadge.label}</span>
                </div>
              </div>
            )}

            <nav aria-label={t.nav.mainLabel}>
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
                    {t.nav.login}
                  </Link>
                  <Link href="/register" onClick={closeMenu} className="btn btn-primary">
                    {t.nav.register}
                  </Link>
                </div>
              )}

              {user && (
                <button type="button" onClick={handleLogout} disabled={isLoggingOut} className="btn btn-outline w-full">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  {t.nav.logout}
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

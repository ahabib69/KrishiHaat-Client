"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

// Login / register links for visitors, a dashboard link for logged-in users
const AuthLinks = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <span className="skeleton h-8 w-36" aria-hidden="true" />;
  }

  if (session) {
    return (
      <Link href="/dashboard" className="btn btn-primary btn-sm">
        Dashboard
      </Link>
    );
  }

  return (
    <nav aria-label="Account" className="flex items-center gap-2">
      <Link href="/login" className="btn btn-ghost btn-sm">
        Log in
      </Link>
      <Link href="/register" className="btn btn-primary btn-sm">
        Register
      </Link>
    </nav>
  );
};

export default AuthLinks;

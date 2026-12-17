"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { User } from "@/types/user";

// Loads the logged-in user's own document from the protected GET /api/users/me route
const AccountOverview = () => {
  const [user, setUser] = useState<User | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiFetch<User>("/users/me")
      .then(setUser)
      .catch((error: Error) => setErrorMessage(error.message));
  }, []);

  if (errorMessage) {
    return (
      <div role="alert" className="alert alert-error">
        {errorMessage}
      </div>
    );
  }

  if (!user) {
    return <div className="skeleton h-56 w-full" role="status" aria-label="Loading your account" />;
  }

  const details = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Phone", value: user.phone || "Not added yet" },
    { label: "District", value: user.district || "Not added yet" },
    ...(user.role === "operator" ? [{ label: "Farm / group", value: user.farmName || "Not added yet" }] : []),
    {
      label: "Member since",
      value: new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    },
  ];

  return (
    <section className="card border border-base-300 bg-base-100">
      <div className="card-body">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="card-title text-xl">Your account</h2>
          <Link href="/dashboard/profile" className="btn btn-outline btn-sm">
            Edit profile
          </Link>
        </div>
        <dl className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-base-content/70">{detail.label}</dt>
              <dd className="mt-1 break-words font-medium">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default AccountOverview;

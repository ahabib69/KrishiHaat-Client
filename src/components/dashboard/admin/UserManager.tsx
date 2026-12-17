"use client";

import { BadgeCheck, SearchX, ShieldOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import ConfirmModal from "@/components/shared/ConfirmModal";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import UserAvatar from "@/components/shared/UserAvatar";
import { useApiData } from "@/hooks/useApiData";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { User } from "@/types/user";

const roleBadges: Record<User["role"], { label: string; className: string }> = {
  user: { label: "Buyer", className: "badge-primary" },
  operator: { label: "Operator", className: "badge-secondary" },
  admin: { label: "Admin", className: "badge-neutral" },
};

const filters = [
  { value: "", label: "All accounts" },
  { value: "waiting", label: "Operators waiting for verification" },
  { value: "operator", label: "Operators" },
  { value: "user", label: "Buyers" },
  { value: "admin", label: "Admins" },
];

// Every account of KrishiHaat. The admin verifies operators here, or takes a verification back.
// Only an operator account can be verified, and the API checks that the request comes from an admin.
const UserManager = () => {
  const { data: users, error, isLoading, retry, refresh } = useApiData<User[]>("/admin/users");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  // The account a request is running for, so only its button shows the spinner
  const [busyUserId, setBusyUserId] = useState("");
  const [userToUnverify, setUserToUnverify] = useState<User | null>(null);

  const changeVerification = async (user: User, isVerified: boolean) => {
    setBusyUserId(user._id);

    try {
      await apiFetch(`/admin/users/${user._id}/verify`, { method: "PATCH", body: JSON.stringify({ isVerified }) });
      toast.success(
        isVerified ? `${user.name} is verified and can create batches now` : `The verification of ${user.name} was removed`,
      );
      refresh();
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : "That did not work. Please try again.");
    }

    setBusyUserId("");
    setUserToUnverify(null);
  };

  if (isLoading) {
    return <ListSkeleton label="Loading the accounts" rows={6} />;
  }

  if (error || !users) {
    return (
      <ErrorState
        title="We could not load the accounts"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  const searchText = search.trim().toLowerCase();

  const shownUsers = users.filter((user) => {
    const matchesFilter =
      !filter || (filter === "waiting" ? user.role === "operator" && !user.isVerified : user.role === filter);
    const matchesSearch =
      !searchText || [user.name, user.email, user.farmName].some((text) => text?.toLowerCase().includes(searchText));

    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="user-search" className="mb-1.5 block text-sm font-medium">
            Search
          </label>
          <input
            id="user-search"
            type="search"
            placeholder="Name, email or farm"
            className="input w-full"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="user-filter" className="mb-1.5 block text-sm font-medium">
            Show
          </label>
          <select
            id="user-filter"
            className="select w-full sm:w-72"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            {filters.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-base-content/75" role="status">
        Showing {shownUsers.length} of {users.length} {users.length === 1 ? "account" : "accounts"}
      </p>

      {shownUsers.length === 0 ? (
        <div className="mt-4">
          <EmptyState icon={SearchX} title="No account matches" message="Try another name, or show all accounts again.">
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilter("");
              }}
              className="btn btn-outline"
            >
              Show all accounts
            </button>
          </EmptyState>
        </div>
      ) : (
        <div
          className="mt-4 overflow-x-auto rounded-box border border-base-300"
          tabIndex={0}
          role="region"
          aria-label="Accounts"
        >
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Account</th>
                <th scope="col">Role</th>
                <th scope="col">Contact</th>
                <th scope="col">Farm / group</th>
                <th scope="col">Joined</th>
                <th scope="col">Verification</th>
                <th scope="col">
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shownUsers.map((user) => (
                <tr key={user._id} data-testid="user-row">
                  <td>
                    <div className="flex items-center gap-3">
                      <UserAvatar name={user.name} image={user.image} />
                      <div className="min-w-0">
                        <span className="block font-medium">{user.name}</span>
                        <span className="block text-sm text-base-content/75">{user.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-sm ${roleBadges[user.role]?.className ?? "badge-ghost"}`}>
                      {roleBadges[user.role]?.label ?? user.role}
                    </span>
                  </td>
                  <td>
                    <span className="block whitespace-nowrap">{user.phone || "—"}</span>
                    <span className="block text-sm text-base-content/75">{user.district}</span>
                  </td>
                  <td className="min-w-40">{user.farmName || "—"}</td>
                  <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
                  <td>
                    {user.role !== "operator" && <span className="text-base-content/70">Not needed</span>}
                    {user.role === "operator" && user.isVerified && (
                      <span className="badge badge-success font-medium">Verified</span>
                    )}
                    {user.role === "operator" && !user.isVerified && (
                      <span className="badge badge-warning font-medium">Waiting</span>
                    )}
                  </td>
                  <td className="text-right">
                    {user.role === "operator" && !user.isVerified && (
                      <button
                        type="button"
                        onClick={() => changeVerification(user, true)}
                        disabled={busyUserId === user._id}
                        className="btn btn-primary btn-sm whitespace-nowrap"
                      >
                        {busyUserId === user._id ? (
                          <span className="loading loading-spinner loading-xs" aria-hidden="true" />
                        ) : (
                          <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                        )}
                        Verify<span className="sr-only"> {user.name}</span>
                      </button>
                    )}
                    {user.role === "operator" && user.isVerified && (
                      <button
                        type="button"
                        onClick={() => setUserToUnverify(user)}
                        className="btn btn-ghost btn-sm whitespace-nowrap text-error"
                      >
                        <ShieldOff className="h-4 w-4" aria-hidden="true" />
                        Remove verification<span className="sr-only"> of {user.name}</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(userToUnverify)}
        title="Remove this verification?"
        confirmLabel="Remove verification"
        isDanger
        isBusy={Boolean(busyUserId)}
        onConfirm={() => userToUnverify && changeVerification(userToUnverify, false)}
        onCancel={() => setUserToUnverify(null)}
      >
        <p>
          <strong>{userToUnverify?.name}</strong>
          {userToUnverify?.farmName ? ` (${userToUnverify.farmName})` : ""} will not be able to create, edit or change
          batches until you verify the account again. The batches that already exist stay as they are.
        </p>
      </ConfirmModal>
    </div>
  );
};

export default UserManager;

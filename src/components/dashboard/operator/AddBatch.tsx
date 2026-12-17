"use client";

import { Clock, Sprout } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { useLanguage } from "@/hooks/useLanguage";
import type { Crop } from "@/types/batch";
import type { User } from "@/types/user";
import BatchForm from "./BatchForm";

// The "Add batch" page of an operator.
// An operator the admin has not verified yet sees why the form is missing instead of the form.
// The API refuses the request of an unverified operator as well, whatever the page shows.
const AddBatch = () => {
  const router = useRouter();
  const { t } = useLanguage();
  const text = t.operator.addBatch;
  // /users/me is read from the database, so a verification from a minute ago is already in it
  const account = useApiData<User>("/users/me");
  const crops = useApiData<Crop[]>("/crops");

  if (account.isLoading || crops.isLoading) {
    return <ListSkeleton label={text.loading} rows={6} rowClassName="h-14" />;
  }

  if (account.error || !account.data) {
    return (
      <ErrorState
        title={text.accountError}
        message={account.error?.message ?? t.common.genericError}
        onRetry={account.retry}
      />
    );
  }

  if (!account.data.isVerified) {
    return (
      <div role="status" className="rounded-box border border-warning bg-warning/10 px-6 py-10 text-center">
        <Clock className="mx-auto h-10 w-10 text-base-content/70" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-semibold">{text.waitingTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-base-content/85">
          {text.waitingText}
        </p>
        <Link href="/dashboard/operator" className="btn btn-outline mt-6">
          {text.backOverview}
        </Link>
      </div>
    );
  }

  if (crops.error || !crops.data) {
    return (
      <ErrorState
        title={text.cropsError}
        message={crops.error?.message ?? t.common.genericError}
        onRetry={crops.retry}
      />
    );
  }

  if (crops.data.length === 0) {
    return (
      <EmptyState
        icon={Sprout}
        title={text.noCropsTitle}
        message={text.noCropsText}
      />
    );
  }

  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6">
      <BatchForm crops={crops.data} onSaved={(batch) => router.push(`/dashboard/operator/my-batches/${batch._id}`)} />
    </div>
  );
};

export default AddBatch;

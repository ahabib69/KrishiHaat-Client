"use client";

import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

type StatCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
};

// One number of an overview page. The cards of a page sit together in a <dl>.
const StatCard = ({ icon: Icon, label, value, hint }: StatCardProps) => {
  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-5">
      <div className="flex items-center justify-between gap-3">
        <dt className="text-sm font-medium text-base-content/75">{label}</dt>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <dd className="mt-2">
        <span className="block break-words font-display text-3xl font-semibold">{value}</span>
        {hint && <span className="mt-1 block text-sm text-base-content/70">{hint}</span>}
      </dd>
    </div>
  );
};

// The grey boxes shown while the numbers are loading
export const StatCardsSkeleton = ({ count }: { count: number }) => {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" role="status" aria-label={t.dashboard.loadingNumbers}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="skeleton h-28 w-full" />
      ))}
    </div>
  );
};

export default StatCard;

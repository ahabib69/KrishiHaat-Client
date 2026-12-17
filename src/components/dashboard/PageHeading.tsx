"use client";

import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import type { DashboardPage } from "@/locales/en/dashboard";

type PageHeadingProps = {
  // Which page this is. Its label, title and text come from the dictionary of the chosen language.
  page: DashboardPage;
};

// The pages that have a button on the right of the heading, and where it leads
const actionLinks: Partial<Record<DashboardPage, string>> = {
  buyer: "/batches",
  operator: "/dashboard/operator/add-batch",
  myBatches: "/dashboard/operator/add-batch",
};

// The top of every dashboard page: small label, the one h1 of the page and a line of text
const PageHeading = ({ page }: PageHeadingProps) => {
  const { t } = useLanguage();
  const text = t.dashboard.pages[page];
  const actionLink = actionLinks[page];

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="eyebrow">{text.eyebrow}</p>
        <h1 className="mt-2 break-words text-3xl font-semibold">{text.title}</h1>
        {text.text && <p className="mt-2 max-w-2xl text-base-content/75">{text.text}</p>}
      </div>
      {actionLink && text.action && (
        <div className="flex flex-wrap gap-2">
          <Link href={actionLink} className="btn btn-primary">
            {text.action}
          </Link>
        </div>
      )}
    </div>
  );
};

export default PageHeading;

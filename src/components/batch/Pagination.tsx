"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

type PaginationProps = {
  page: number;
  totalPages: number;
  // The address of a page, with the current search and filters kept in it
  getHref: (page: number) => string;
};

// First page, last page and the pages next to the current one: 1 ... 4 5 6 ... 12
const getPageNumbers = (page: number, totalPages: number) => {
  const pages: number[] = [];

  for (let number = 1; number <= totalPages; number++) {
    if (number === 1 || number === totalPages || Math.abs(number - page) <= 1) {
      pages.push(number);
    }
  }

  return pages;
};

// Every button is a real link, so a page can be opened in a new tab and the back button works
const Pagination = ({ page, totalPages, getHref }: PaginationProps) => {
  const { t } = useLanguage();

  if (totalPages <= 1) {
    return null;
  }

  const pages = getPageNumbers(page, totalPages);

  return (
    <nav aria-label={t.batches.pages} className="flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={getHref(page - 1)} className="btn btn-outline btn-sm">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          {t.batches.previous}
        </Link>
      ) : (
        <span className="btn btn-outline btn-sm btn-disabled" aria-disabled="true">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          {t.batches.previous}
        </span>
      )}

      <ul className="flex items-center gap-1">
        {pages.map((number, index) => (
          <li key={number} className="flex items-center gap-1">
            {/* A gap in the numbers, for example between 1 and 4 */}
            {index > 0 && number - pages[index - 1] > 1 && (
              <span className="px-1 text-base-content/60" aria-hidden="true">
                &hellip;
              </span>
            )}
            <Link
              href={getHref(number)}
              aria-label={t.batches.page(number)}
              aria-current={number === page ? "page" : undefined}
              className={`btn btn-sm btn-square ${number === page ? "btn-primary" : "btn-ghost"}`}
            >
              {number}
            </Link>
          </li>
        ))}
      </ul>

      {page < totalPages ? (
        <Link href={getHref(page + 1)} className="btn btn-outline btn-sm">
          {t.batches.next}
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className="btn btn-outline btn-sm btn-disabled" aria-disabled="true">
          {t.batches.next}
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
};

export default Pagination;

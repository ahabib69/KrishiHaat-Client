"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, SORT_OPTIONS } from "@/lib/batch";
import { DISTRICTS } from "@/lib/districts";
import type { BatchFilters as Filters } from "@/types/batch";

type BatchFiltersProps = {
  filters: Filters;
  onChange: (changes: Partial<Filters>) => void;
  onClear: () => void;
};

// Search box, category, district and sort order of the marketplace.
// The chosen values live in the URL (see BatchBrowser); only the text being typed is kept here.
const BatchFilters = ({ filters, onChange, onClear }: BatchFiltersProps) => {
  const [searchText, setSearchText] = useState(filters.search);
  const [appliedSearch, setAppliedSearch] = useState(filters.search);

  // The search in the URL changed without typing (back button, "Clear filters"), so the box follows it
  if (filters.search !== appliedSearch) {
    setAppliedSearch(filters.search);
    setSearchText(filters.search);
  }

  const hasFilters = Boolean(filters.search || filters.category || filters.district || filters.sort);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const search = searchText.trim();

    // Searching for the same words again would only repeat the request
    if (search !== filters.search) {
      onChange({ search });
    }
  };

  return (
    <section aria-label="Search and filters" className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-5">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <form role="search" onSubmit={handleSearch}>
          <label htmlFor="batch-search" className="mb-1.5 block text-sm font-medium">
            Search
          </label>
          <div className="flex gap-2">
            <label className="input w-full">
              <Search className="h-4 w-4 opacity-60" aria-hidden="true" />
              <input
                id="batch-search"
                type="search"
                value={searchText}
                maxLength={100}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Batch title or crop, e.g. mango"
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </div>
        </form>

        <div>
          <label htmlFor="batch-category" className="mb-1.5 block text-sm font-medium">
            Category
          </label>
          <select
            id="batch-category"
            className="select w-full"
            value={filters.category}
            onChange={(event) => onChange({ category: event.target.value })}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="batch-district" className="mb-1.5 block text-sm font-medium">
            District
          </label>
          <select
            id="batch-district"
            className="select w-full"
            value={filters.district}
            onChange={(event) => onChange({ district: event.target.value })}
          >
            <option value="">All districts</option>
            {DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="batch-sort" className="mb-1.5 block text-sm font-medium">
            Sort by
          </label>
          <select
            id="batch-sort"
            className="select w-full"
            value={filters.sort}
            onChange={(event) => onChange({ sort: event.target.value })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-base-300 pt-4">
          <span className="text-sm text-base-content/75">Showing results for:</span>
          {filters.search && <span className="badge badge-outline">&ldquo;{filters.search}&rdquo;</span>}
          {filters.category && <span className="badge badge-outline">{filters.category}</span>}
          {filters.district && <span className="badge badge-outline">{filters.district}</span>}
          {filters.sort && (
            <span className="badge badge-outline">
              {SORT_OPTIONS.find((option) => option.value === filters.sort)?.label}
            </span>
          )}
          <button type="button" onClick={onClear} className="btn btn-ghost btn-sm ml-auto">
            <X className="h-4 w-4" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
};

export default BatchFilters;

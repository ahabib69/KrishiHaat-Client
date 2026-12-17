"use client";

import { useEffect, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { getLanguage } from "@/lib/language";
import { dictionaries } from "@/locales";

type Result<T> = {
  key: string;
  data: T | null;
  error: ApiError | null;
};

// fetch() itself fails with a plain error when the request could not be sent at all
const toApiError = (error: unknown) => {
  if (error instanceof ApiError) {
    return error;
  }

  return new ApiError(0, dictionaries[getLanguage()].common.noConnection);
};

// The same as usePublicData, for the protected routes of the dashboards: the request carries
// the token, and the hook gives back what the API has in "data".
// retry() shows the loading state again; refresh() quietly replaces the data that is on the screen.
export const useApiData = <T>(path: string) => {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result<T> | null>(null);
  const key = `${path}#${attempt}`;

  useEffect(() => {
    // If the path changes before the answer arrives, the old answer is thrown away
    let isLatest = true;

    apiFetch<T>(path)
      .then((data) => {
        if (isLatest) setResult({ key, data, error: null });
      })
      .catch((error: unknown) => {
        if (isLatest) setResult({ key, data: null, error: toApiError(error) });
      });

    return () => {
      isLatest = false;
    };
  }, [path, key]);

  const isLoading = result?.key !== key;

  const retry = () => setAttempt((current) => current + 1);

  const refresh = () => {
    apiFetch<T>(path)
      .then((data) => setResult({ key, data, error: null }))
      // The data already on the screen stays if the refresh fails
      .catch(() => {});
  };

  return {
    data: isLoading ? null : result.data,
    error: isLoading ? null : result.error,
    isLoading,
    retry,
    refresh,
  };
};

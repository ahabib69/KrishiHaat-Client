"use client";

import { useEffect, useState } from "react";
import { publicFetch } from "@/lib/api";
import type { ApiError } from "@/lib/api";

type Result<T> = {
  key: string;
  data: T | null;
  error: ApiError | null;
};

// Loads a public API path (batches, crops) and loads it again when the path changes.
// retry() shows the loading state again; refresh() quietly replaces the data that is on the screen.
export const usePublicData = <T>(path: string) => {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result<T> | null>(null);
  const key = `${path}#${attempt}`;

  useEffect(() => {
    // If the path changes before the answer arrives, the old answer is thrown away
    let isLatest = true;

    publicFetch<T>(path)
      .then((data) => {
        if (isLatest) setResult({ key, data, error: null });
      })
      .catch((error: ApiError) => {
        if (isLatest) setResult({ key, data: null, error });
      });

    return () => {
      isLatest = false;
    };
  }, [path, key]);

  // The answer in state still belongs to the previous path while the new one is on its way
  const isLoading = result?.key !== key;

  const retry = () => setAttempt((current) => current + 1);

  const refresh = () => {
    publicFetch<T>(path)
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

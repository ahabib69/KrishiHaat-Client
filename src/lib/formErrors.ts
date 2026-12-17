import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ApiError } from "@/lib/api";

// When the API answers "Validation failed", every message comes with the field it belongs to.
// This puts each message under its field and tells whether at least one field was found.
export const showFieldErrors = <T extends FieldValues>(
  error: ApiError,
  fieldNames: readonly Path<T>[],
  setError: UseFormSetError<T>,
) => {
  const fieldErrors = error.fieldErrors.filter((fieldError) => {
    return fieldNames.some((name) => name === fieldError.path);
  });

  fieldErrors.forEach((fieldError) => {
    setError(fieldError.path as Path<T>, { message: fieldError.message });
  });

  return fieldErrors.length > 0;
};

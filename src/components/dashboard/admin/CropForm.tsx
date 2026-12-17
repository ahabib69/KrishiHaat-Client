"use client";

import { Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/auth/FormField";
import { ApiError, apiFetch } from "@/lib/api";
import { CATEGORIES } from "@/lib/batch";
import { showFieldErrors } from "@/lib/formErrors";
import type { Crop } from "@/types/batch";

type CropFormValues = {
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
};

type CropFormProps = {
  // Given when an existing crop is edited
  crop?: Crop;
  onSaved: () => void;
  onCancel: () => void;
};

const fieldNames = ["name", "category", "image", "season", "description"] as const;

// Text with a minimum and a maximum length, counted without the spaces around it
const textLength = (label: string, min: number, max: number) => {
  return (value: string) => {
    const length = value.trim().length;

    if (length < min) return `${label} must be at least ${min} characters`;
    if (length > max) return `${label} can be at most ${max} characters`;
    return true;
  };
};

// The form for a new crop of the catalog and for editing one
const CropForm = ({ crop, onSaved, onCancel }: CropFormProps) => {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CropFormValues>({
    defaultValues: {
      name: crop?.name ?? "",
      category: crop?.category ?? "",
      image: crop?.image ?? "",
      season: crop?.season ?? "",
      description: crop?.description ?? "",
    },
  });

  const onSubmit = async (values: CropFormValues) => {
    setServerError("");

    const body = JSON.stringify({
      name: values.name.trim(),
      category: values.category,
      image: values.image.trim(),
      season: values.season.trim(),
      description: values.description.trim(),
    });

    try {
      if (crop) {
        await apiFetch(`/crops/${crop._id}`, { method: "PATCH", body });
        toast.success("Crop updated");
      } else {
        await apiFetch("/crops", { method: "POST", body });
        toast.success("Crop added to the catalog");
      }

      onSaved();
    } catch (error) {
      if (!(error instanceof ApiError)) {
        setServerError("Could not reach KrishiHaat. Please check your internet connection and try again.");
        return;
      }

      if (showFieldErrors(error, fieldNames, setError)) {
        setServerError("Please correct the marked fields and try again.");
        return;
      }

      // For example a crop with this name already exists
      setServerError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Crop name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            placeholder="Himsagar Mango"
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", { validate: textLength("Crop name", 2, 60) })}
          />
        </FormField>

        <FormField label="Category" htmlFor="category" error={errors.category?.message}>
          <select
            id="category"
            className={`select w-full ${errors.category ? "select-error" : ""}`}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "category-error" : undefined}
            {...register("category", { required: "Choose a category" })}
          >
            <option value="">Choose a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Season" htmlFor="season" error={errors.season?.message}>
          <input
            id="season"
            type="text"
            placeholder="Summer (May - July)"
            className={`input w-full ${errors.season ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.season)}
            aria-describedby={errors.season ? "season-error" : undefined}
            {...register("season", { validate: textLength("Season", 2, 60) })}
          />
        </FormField>

        <FormField
          label="Photo link"
          htmlFor="image"
          error={errors.image?.message}
          hint="The web address of a photo, starting with https://"
        >
          <input
            id="image"
            type="url"
            inputMode="url"
            placeholder="https://..."
            className={`input w-full ${errors.image ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.image)}
            aria-describedby={errors.image ? "image-error" : undefined}
            {...register("image", {
              validate: (value) => /^https?:\/\/\S+$/.test(value.trim()) || "Enter a full photo link, starting with https://",
            })}
          />
        </FormField>
      </div>

      <FormField
        label="Description"
        htmlFor="description"
        error={errors.description?.message}
        hint="One or two sentences about the crop (10 to 500 characters)"
      >
        <textarea
          id="description"
          rows={3}
          className={`textarea w-full ${errors.description ? "textarea-error" : ""}`}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          {...register("description", { validate: textLength("Description", 10, 500) })}
        />
      </FormField>

      {serverError && (
        <div role="alert" className="alert alert-error alert-soft">
          {serverError}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isSubmitting ? (
            <span className="loading loading-spinner loading-sm" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          {crop ? "Save changes" : "Add crop"}
        </button>
        <button type="button" onClick={onCancel} disabled={isSubmitting} className="btn btn-ghost">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CropForm;

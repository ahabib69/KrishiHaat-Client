"use client";

import { Save } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/auth/FormField";
import BatchImage from "@/components/batch/BatchImage";
import { ApiError, apiFetch } from "@/lib/api";
import { getEarliestHarvestDate } from "@/lib/batch";
import { DISTRICTS } from "@/lib/districts";
import { showFieldErrors } from "@/lib/formErrors";
import { formatKg, toDateInputValue } from "@/lib/format";
import type { Batch, Crop } from "@/types/batch";

type BatchFormValues = {
  cropId: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
};

type BatchFormProps = {
  // The active crops of the catalog. Only needed for a new batch: the crop of a batch cannot be changed later.
  crops?: Crop[];
  // Given when an existing batch is edited
  batch?: Batch;
  onSaved: (batch: Batch) => void;
  onCancel?: () => void;
};

const fieldNames = [
  "cropId",
  "title",
  "description",
  "image",
  "district",
  "harvestDate",
  "totalKg",
  "pricePerKg",
  "minOrderKg",
  "deliveryCharge",
] as const;

// The DaisyUI class of each kind of field, and the class that turns it red
const errorClasses = {
  input: "input-error",
  select: "select-error",
  textarea: "textarea-error",
};

// Kilograms and taka are whole numbers everywhere in KrishiHaat
const wholeNumber = (label: string, min: number) => {
  return (value: number) => {
    if (Number.isNaN(value)) return `${label} is required`;
    if (!Number.isInteger(value)) return `${label} must be a whole number`;
    if (value < min) return `${label} must be at least ${min}`;
    if (value > 1000000) return `${label} is too large`;
    return true;
  };
};

// The form for a new batch and for editing an open batch.
// The operator, the farm name, the available stock and the status are never sent: the server
// takes the operator from the token and works out the rest itself.
const BatchForm = ({ crops = [], batch, onSaved, onCancel }: BatchFormProps) => {
  const [serverError, setServerError] = useState("");
  const isEditing = Boolean(batch);
  const soldKg = batch ? batch.totalKg - batch.availableKg : 0;
  const earliestDate = getEarliestHarvestDate();

  const {
    register,
    handleSubmit,
    setError,
    getValues,
    control,
    formState: { errors, isSubmitting, dirtyFields, isDirty },
  } = useForm<BatchFormValues>({
    defaultValues: {
      cropId: batch?.cropId ?? "",
      title: batch?.title ?? "",
      description: batch?.description ?? "",
      image: batch?.image ?? "",
      district: batch?.district ?? "",
      harvestDate: batch ? toDateInputValue(batch.harvestDate) : "",
      totalKg: batch?.totalKg,
      pricePerKg: batch?.pricePerKg,
      minOrderKg: batch?.minOrderKg,
      deliveryCharge: batch?.deliveryCharge,
    },
  });

  const typedImage = useWatch({ control, name: "image" });

  const onSubmit = async (values: BatchFormValues) => {
    setServerError("");

    const allFields = {
      title: values.title.trim(),
      description: values.description.trim(),
      image: values.image.trim(),
      district: values.district,
      harvestDate: values.harvestDate,
      totalKg: values.totalKg,
      pricePerKg: values.pricePerKg,
      minOrderKg: values.minOrderKg,
      deliveryCharge: values.deliveryCharge,
    };

    try {
      if (batch) {
        // Only the fields that were changed are sent. An untouched harvest date that has
        // already passed would otherwise be refused, although nobody changed it.
        const changedFields = Object.fromEntries(
          Object.entries(allFields).filter(([name]) => dirtyFields[name as keyof BatchFormValues]),
        );

        const updatedBatch = await apiFetch<Batch>(`/batches/${batch._id}`, {
          method: "PATCH",
          body: JSON.stringify(changedFields),
        });

        toast.success("Batch updated");
        onSaved(updatedBatch);
        return;
      }

      const newBatch = await apiFetch<Batch>("/batches", {
        method: "POST",
        body: JSON.stringify({ cropId: values.cropId, ...allFields }),
      });

      toast.success("Batch created. It is now open for pre-order.");
      onSaved(newBatch);
    } catch (error) {
      if (!(error instanceof ApiError)) {
        setServerError("Could not reach KrishiHaat. Please check your internet connection and try again.");
        return;
      }

      if (showFieldErrors(error, fieldNames, setError)) {
        setServerError("Please correct the marked fields and try again.");
        return;
      }

      setServerError(error.message);
    }
  };

  // Marks a field red and connects it with its error message
  const fieldProps = (name: keyof BatchFormValues, kind: keyof typeof errorClasses) => {
    return {
      id: name,
      className: `${kind} w-full ${errors[name] ? errorClasses[kind] : ""}`,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {!isEditing && (
        <FormField
          label="Crop"
          htmlFor="cropId"
          error={errors.cropId?.message}
          hint="The crop decides the category of the batch. New crops are added by the admin."
        >
          <select {...fieldProps("cropId", "select")} {...register("cropId", { required: "Choose the crop of this batch" })}>
            <option value="">Choose a crop</option>
            {crops.map((crop) => (
              <option key={crop._id} value={crop._id}>
                {crop.name} ({crop.category})
              </option>
            ))}
          </select>
        </FormField>
      )}

      <FormField label="Batch title" htmlFor="title" error={errors.title?.message}>
        <input
          type="text"
          placeholder="Himsagar Mango - First Week of June"
          {...fieldProps("title", "input")}
          {...register("title", {
            validate: (value) => {
              const length = value.trim().length;

              if (length < 5) return "Title must be at least 5 characters";
              if (length > 100) return "Title can be at most 100 characters";
              return true;
            },
          })}
        />
      </FormField>

      <FormField
        label="Description"
        htmlFor="description"
        error={errors.description?.message}
        hint="How it is grown, how it is packed and what the buyer can expect (20 to 1000 characters)"
      >
        <textarea
          rows={4}
          {...fieldProps("description", "textarea")}
          {...register("description", {
            validate: (value) => {
              const length = value.trim().length;

              if (length < 20) return "Description must be at least 20 characters";
              if (length > 1000) return "Description can be at most 1000 characters";
              return true;
            },
          })}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-[1fr_8rem]">
        <FormField
          label="Photo link"
          htmlFor="image"
          error={errors.image?.message}
          hint="The web address of a photo of the crop, starting with https://"
        >
          <input
            type="url"
            inputMode="url"
            placeholder="https://..."
            {...fieldProps("image", "input")}
            {...register("image", {
              validate: (value) => /^https?:\/\/\S+$/.test(value.trim()) || "Enter a full photo link, starting with https://",
            })}
          />
        </FormField>
        <div className="aspect-[4/3] overflow-hidden rounded-field border border-base-300 bg-base-200 sm:self-start">
          <BatchImage key={typedImage} src={/^https?:\/\//.test(typedImage ?? "") ? typedImage : ""} alt="Preview of the photo" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="District" htmlFor="district" error={errors.district?.message}>
          <select {...fieldProps("district", "select")} {...register("district", { required: "Choose the district of the farm" })}>
            <option value="">Choose a district</option>
            {DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Harvest date"
          htmlFor="harvestDate"
          error={errors.harvestDate?.message}
          hint="Buyers can pre-order until this day"
        >
          <input
            type="date"
            min={earliestDate}
            {...fieldProps("harvestDate", "input")}
            {...register("harvestDate", {
              required: "Choose the harvest date",
              validate: (value) => {
                // An untouched date of a batch that is being edited is not sent, so it is not checked
                if (isEditing && !dirtyFields.harvestDate) return true;

                return value >= earliestDate || "Harvest date must be in the future";
              },
            })}
          />
        </FormField>

        <FormField
          label="Total quantity (kg)"
          htmlFor="totalKg"
          error={errors.totalKg?.message}
          hint={soldKg > 0 ? `${formatKg(soldKg)} is already sold, so the total cannot go below that` : undefined}
        >
          <input
            type="number"
            inputMode="numeric"
            min={Math.max(1, soldKg)}
            step={1}
            {...fieldProps("totalKg", "input")}
            {...register("totalKg", {
              valueAsNumber: true,
              validate: (value) => {
                const result = wholeNumber("Total quantity", 1)(value);

                if (result !== true) return result;
                if (value < soldKg) return `Total quantity cannot be less than the ${soldKg} kg already sold`;
                return true;
              },
            })}
          />
        </FormField>

        <FormField label="Price per kg (৳)" htmlFor="pricePerKg" error={errors.pricePerKg?.message}>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            {...fieldProps("pricePerKg", "input")}
            {...register("pricePerKg", { valueAsNumber: true, validate: wholeNumber("Price per kg", 1) })}
          />
        </FormField>

        <FormField
          label="Minimum order (kg)"
          htmlFor="minOrderKg"
          error={errors.minOrderKg?.message}
          hint="The smallest quantity one buyer can order"
        >
          <input
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            {...fieldProps("minOrderKg", "input")}
            {...register("minOrderKg", {
              valueAsNumber: true,
              validate: (value) => {
                const result = wholeNumber("Minimum order", 1)(value);

                if (result !== true) return result;
                if (value > getValues("totalKg")) return "Minimum order cannot be more than the total quantity";
                return true;
              },
            })}
          />
        </FormField>

        <FormField
          label="Delivery charge per order (৳)"
          htmlFor="deliveryCharge"
          error={errors.deliveryCharge?.message}
          hint="Write 0 for free delivery"
        >
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            {...fieldProps("deliveryCharge", "input")}
            {...register("deliveryCharge", { valueAsNumber: true, validate: wholeNumber("Delivery charge", 0) })}
          />
        </FormField>
      </div>

      {serverError && (
        <div role="alert" className="alert alert-error alert-soft">
          {serverError}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={isSubmitting || (isEditing && !isDirty)} className="btn btn-primary">
          {isSubmitting ? (
            <span className="loading loading-spinner loading-sm" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          {isEditing ? "Save changes" : "Create batch"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isSubmitting} className="btn btn-ghost">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default BatchForm;

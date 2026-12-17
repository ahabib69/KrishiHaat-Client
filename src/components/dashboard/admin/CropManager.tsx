"use client";

import { Eye, EyeOff, Pencil, Plus, Sprout, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import BatchImage from "@/components/batch/BatchImage";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import ConfirmModal from "@/components/shared/ConfirmModal";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { apiFetch } from "@/lib/api";
import type { Crop } from "@/types/batch";
import CropForm from "./CropForm";

// The crop catalog of the admin: add, edit, hide and delete crops.
// A crop that batches already use cannot be deleted (the API refuses it), it can only be deactivated.
const CropManager = () => {
  // includeInactive: the public list hides inactive crops, the admin needs to see them
  const { data: crops, error, isLoading, retry, refresh } = useApiData<Crop[]>("/crops?includeInactive=true");
  // "new" opens the empty form, a crop opens the form with that crop in it
  const [formCrop, setFormCrop] = useState<Crop | "new" | null>(null);
  const [cropToDelete, setCropToDelete] = useState<Crop | null>(null);
  const [busyCropId, setBusyCropId] = useState("");

  const toggleActive = async (crop: Crop) => {
    setBusyCropId(crop._id);

    try {
      await apiFetch(`/crops/${crop._id}`, { method: "PATCH", body: JSON.stringify({ isActive: !crop.isActive }) });
      toast.success(crop.isActive ? `${crop.name} is hidden from the catalog` : `${crop.name} is active again`);
      refresh();
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : "That did not work. Please try again.");
    }

    setBusyCropId("");
  };

  const handleDelete = async () => {
    if (!cropToDelete) {
      return;
    }

    setBusyCropId(cropToDelete._id);

    try {
      await apiFetch(`/crops/${cropToDelete._id}`, { method: "DELETE" });
      toast.success(`${cropToDelete.name} was deleted`);
      refresh();
    } catch (requestError) {
      // "This crop is used by existing batches and cannot be deleted. Deactivate it instead."
      toast.error(requestError instanceof Error ? requestError.message : "The crop could not be deleted");
    }

    setBusyCropId("");
    setCropToDelete(null);
  };

  if (isLoading) {
    return <ListSkeleton label="Loading the crops" rows={6} />;
  }

  if (error || !crops) {
    return (
      <ErrorState
        title="We could not load the crops"
        message={error?.message ?? "Something went wrong. Please try again."}
        onRetry={retry}
      />
    );
  }

  return (
    <div>
      {formCrop ? (
        <section className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6" aria-labelledby="crop-form-title">
          <h2 id="crop-form-title" className="mb-5 text-xl font-semibold">
            {formCrop === "new" ? "Add a crop" : `Edit ${formCrop.name}`}
          </h2>
          <CropForm
            // A new key gives a fresh form when the admin moves from one crop to another
            key={formCrop === "new" ? "new" : formCrop._id}
            crop={formCrop === "new" ? undefined : formCrop}
            onCancel={() => setFormCrop(null)}
            onSaved={() => {
              setFormCrop(null);
              refresh();
            }}
          />
        </section>
      ) : (
        <button type="button" onClick={() => setFormCrop("new")} className="btn btn-primary">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add a crop
        </button>
      )}

      <h2 className="mt-8 text-xl font-semibold">
        Catalog ({crops.length} {crops.length === 1 ? "crop" : "crops"})
      </h2>

      {crops.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={Sprout}
            title="The catalog is empty"
            message="Operators choose the crop of a batch from this catalog, so add the first crop."
          />
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-box border border-base-300" tabIndex={0} role="region" aria-label="Crops">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Crop</th>
                <th scope="col">Category</th>
                <th scope="col">Season</th>
                <th scope="col">Status</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {crops.map((crop) => (
                <tr key={crop._id} data-testid="crop-row">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-field bg-base-200">
                        <BatchImage src={crop.image} alt="" />
                      </div>
                      <span className="min-w-28 font-medium">{crop.name}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap">{crop.category}</td>
                  <td className="min-w-36">{crop.season}</td>
                  <td>
                    {crop.isActive ? (
                      <span className="badge badge-success font-medium">Active</span>
                    ) : (
                      <span className="badge badge-outline font-medium">Hidden</span>
                    )}
                  </td>
                  <td>
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setFormCrop(crop)}
                        className="btn btn-ghost btn-sm"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                        Edit<span className="sr-only"> {crop.name}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(crop)}
                        disabled={busyCropId === crop._id}
                        className="btn btn-ghost btn-sm whitespace-nowrap"
                      >
                        {crop.isActive ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                        {crop.isActive ? "Deactivate" : "Activate"}
                        <span className="sr-only"> {crop.name}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCropToDelete(crop)}
                        className="btn btn-ghost btn-sm text-error"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        Delete<span className="sr-only"> {crop.name}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(cropToDelete)}
        title="Delete this crop?"
        confirmLabel="Delete crop"
        isDanger
        isBusy={Boolean(cropToDelete) && busyCropId === cropToDelete?._id}
        onConfirm={handleDelete}
        onCancel={() => setCropToDelete(null)}
      >
        <p>
          <strong>{cropToDelete?.name}</strong> will be removed from the catalog. This cannot be undone.
        </p>
        <p className="mt-2">A crop that batches already use cannot be deleted. Deactivate it instead to hide it.</p>
      </ConfirmModal>
    </div>
  );
};

export default CropManager;

"use client";

import { Eye, EyeOff, Pencil, Plus, Sprout, Trash2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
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
  const { t } = useLanguage();
  const text = t.admin.crops;
  const { data: crops, error, isLoading, retry, refresh } = useApiData<Crop[]>("/crops?includeInactive=true");
  // "new" opens the empty form, a crop opens the form with that crop in it
  const [formCrop, setFormCrop] = useState<Crop | "new" | null>(null);
  const [cropToDelete, setCropToDelete] = useState<Crop | null>(null);
  const [busyCropId, setBusyCropId] = useState("");

  const toggleActive = async (crop: Crop) => {
    setBusyCropId(crop._id);

    try {
      await apiFetch(`/crops/${crop._id}`, { method: "PATCH", body: JSON.stringify({ isActive: !crop.isActive }) });
      toast.success(crop.isActive ? text.hiddenToast(crop.name) : text.activeToast(crop.name));
      refresh();
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : text.apiFallback);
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
      toast.success(text.deletedToast(cropToDelete.name));
      refresh();
    } catch (requestError) {
      // "This crop is used by existing batches and cannot be deleted. Deactivate it instead."
      toast.error(requestError instanceof Error ? requestError.message : text.deleteFailed);
    }

    setBusyCropId("");
    setCropToDelete(null);
  };

  if (isLoading) {
    return <ListSkeleton label={text.loading} rows={6} />;
  }

  if (error || !crops) {
    return (
      <ErrorState
        title={text.loadError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  return (
    <div>
      {formCrop ? (
        <section className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6" aria-labelledby="crop-form-title">
          <h2 id="crop-form-title" className="mb-5 text-xl font-semibold">
            {formCrop === "new" ? text.add : text.edit(formCrop.name)}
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
          {text.add}
        </button>
      )}

      <h2 className="mt-8 text-xl font-semibold">
        {text.catalogCount(crops.length)}
      </h2>

      {crops.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={Sprout}
            title={text.emptyTitle}
            message={text.emptyText}
          />
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-box border border-base-300" tabIndex={0} role="region" aria-label={text.cropsLabel}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">{text.crop}</th>
                <th scope="col">{text.category}</th>
                <th scope="col">{text.season}</th>
                <th scope="col">{text.status}</th>
                <th scope="col">
                  <span className="sr-only">{text.actions}</span>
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
                  <td className="whitespace-nowrap">{t.common.categories[crop.category] ?? crop.category}</td>
                  <td className="min-w-36">{crop.season}</td>
                  <td>
                    {crop.isActive ? (
                      <span className="badge badge-success font-medium">{text.active}</span>
                    ) : (
                      <span className="badge badge-outline font-medium">{text.hidden}</span>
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
                        {text.editButton}<span className="sr-only"> {crop.name}</span>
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
                        {crop.isActive ? text.deactivate : text.activate}
                        <span className="sr-only"> {crop.name}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCropToDelete(crop)}
                        className="btn btn-ghost btn-sm text-error"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        {text.delete}<span className="sr-only"> {crop.name}</span>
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
        title={text.deleteTitle}
        confirmLabel={text.deleteConfirm}
        isDanger
        isBusy={Boolean(cropToDelete) && busyCropId === cropToDelete?._id}
        onConfirm={handleDelete}
        onCancel={() => setCropToDelete(null)}
      >
        <p>
          <strong>{cropToDelete?.name}</strong> {text.deleteText}
        </p>
        <p className="mt-2">{text.deleteUsedNote}</p>
      </ConfirmModal>
    </div>
  );
};

export default CropManager;

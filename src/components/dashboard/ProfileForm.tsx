"use client";

import { Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/auth/FormField";
import ErrorState from "@/components/shared/ErrorState";
import UserAvatar from "@/components/shared/UserAvatar";
import { useApiData } from "@/hooks/useApiData";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/districts";
import type { User } from "@/types/user";

type ProfileFormValues = {
  name: string;
  image: string;
  phone: string;
  district: string;
  address: string;
  farmName: string;
};

type ProfileFieldsProps = {
  user: User;
  onSaved: () => void;
};

// The form itself. It is rendered after the user document has arrived, so the fields start with the saved values.
const ProfileFields = ({ user, onSaved }: ProfileFieldsProps) => {
  const { t } = useLanguage();
  const text = t.dashboard.profile;
  const [serverError, setServerError] = useState("");
  const isOperator = user.role === "operator";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      name: user.name,
      image: user.image ?? "",
      phone: user.phone ?? "",
      district: user.district ?? "",
      address: user.address ?? "",
      farmName: user.farmName ?? "",
    },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    setServerError("");

    const profile = {
      name: values.name.trim(),
      image: values.image.trim(),
      phone: values.phone.trim(),
      district: values.district,
      address: values.address.trim(),
      // Only operators have a farm name
      ...(isOperator ? { farmName: values.farmName.trim() } : {}),
    };

    // BetterAuth saves the profile. The server accepts only these fields,
    // so the email, the role and the verification cannot be changed from here.
    const { error } = await authClient.updateUser(profile);

    if (error) {
      setServerError(error.message || text.saveFailed);
      return;
    }

    toast.success(text.saved);
    reset({ ...values, ...profile });
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="flex items-center gap-4">
        <UserAvatar name={user.name} image={user.image} className="h-16 w-16 text-2xl" />
        <div className="min-w-0">
          <p className="break-words font-semibold" data-testid="profile-email">
            {user.email}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-base-content/75">
            <span className="badge badge-outline font-medium">{text.roleNames[user.role]}</span>
            {isOperator && (
              <span className={`badge font-medium ${user.isVerified ? "badge-success" : "badge-warning"}`}>
                {user.isVerified ? text.verified : text.waiting}
              </span>
            )}
          </p>
        </div>
      </div>

      <p className="text-sm text-base-content/75">{text.fixedNote}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label={text.fullName} htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", {
              validate: (value) => value.trim().length >= 2 || text.fullNameShort,
            })}
          />
        </FormField>

        <FormField
          label={text.phone}
          htmlFor="phone"
          error={errors.phone?.message}
          hint={text.phoneHint}
        >
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="01XXXXXXXXX"
            className={`input w-full ${errors.phone ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone", {
              validate: (value) => {
                const phone = value.trim();
                return !phone || /^01[3-9]\d{8}$/.test(phone) || text.phoneInvalid;
              },
            })}
          />
        </FormField>

        <FormField label={text.district} htmlFor="district" error={errors.district?.message}>
          <select
            id="district"
            className={`select w-full ${errors.district ? "select-error" : ""}`}
            aria-invalid={Boolean(errors.district)}
            {...register("district")}
          >
            <option value="">{text.notChosen}</option>
            {DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {t.common.districts[district] ?? district}
              </option>
            ))}
          </select>
        </FormField>

        {isOperator && (
          <FormField label={text.farmName} htmlFor="farmName" error={errors.farmName?.message}>
            <input
              id="farmName"
              type="text"
              className={`input w-full ${errors.farmName ? "input-error" : ""}`}
              aria-invalid={Boolean(errors.farmName)}
              aria-describedby={errors.farmName ? "farmName-error" : undefined}
              {...register("farmName", {
                validate: (value) => {
                  const farmName = value.trim();

                  if (farmName.length < 2) return text.farmNameShort;
                  if (farmName.length > 100) return text.farmNameLong;
                  return true;
                },
              })}
            />
          </FormField>
        )}
      </div>

      <FormField
        label={text.address}
        htmlFor="address"
        error={errors.address?.message}
        hint={text.addressHint}
      >
        <textarea
          id="address"
          rows={2}
          autoComplete="street-address"
          className={`textarea w-full ${errors.address ? "textarea-error" : ""}`}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? "address-error" : undefined}
          {...register("address", {
            validate: (value) => value.trim().length <= 200 || text.addressLong,
          })}
        />
      </FormField>

      <FormField
        label={text.photo}
        htmlFor="image"
        error={errors.image?.message}
        hint={text.photoHint}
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
            validate: (value) => {
              const image = value.trim();
              return !image || /^https?:\/\/\S+$/.test(image) || text.photoInvalid;
            },
          })}
        />
      </FormField>

      {serverError && (
        <div role="alert" className="alert alert-error alert-soft">
          {serverError}
        </div>
      )}

      <button type="submit" disabled={isSubmitting || !isDirty} className="btn btn-primary">
        {isSubmitting ? (
          <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        ) : (
          <Save className="h-4 w-4" aria-hidden="true" />
        )}
        {text.save}
      </button>
    </form>
  );
};

// Loads the saved profile from GET /api/users/me and shows the form
const ProfileForm = () => {
  const { data: user, error, isLoading, retry, refresh } = useApiData<User>("/users/me");
  const { t } = useLanguage();

  if (isLoading) {
    return <div className="skeleton h-96 w-full" role="status" aria-label={t.dashboard.profile.loading} />;
  }

  if (error || !user) {
    return (
      <ErrorState
        title={t.dashboard.profile.loadError}
        message={error?.message ?? t.common.genericError}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6">
      <ProfileFields user={user} onSaved={refresh} />
    </div>
  );
};

export default ProfileForm;

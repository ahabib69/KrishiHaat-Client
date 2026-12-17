"use client";

import { Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/auth/FormField";
import ErrorState from "@/components/shared/ErrorState";
import UserAvatar from "@/components/shared/UserAvatar";
import { useApiData } from "@/hooks/useApiData";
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

const roleNames = { user: "Buyer", operator: "Farmer / Operator", admin: "Admin" };

type ProfileFieldsProps = {
  user: User;
  onSaved: () => void;
};

// The form itself. It is rendered after the user document has arrived, so the fields start with the saved values.
const ProfileFields = ({ user, onSaved }: ProfileFieldsProps) => {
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
      setServerError(error.message || "Your profile could not be saved. Please try again.");
      return;
    }

    toast.success("Profile saved");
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
            <span className="badge badge-outline font-medium">{roleNames[user.role]}</span>
            {isOperator && (
              <span className={`badge font-medium ${user.isVerified ? "badge-success" : "badge-warning"}`}>
                {user.isVerified ? "Verified" : "Waiting for verification"}
              </span>
            )}
          </p>
        </div>
      </div>

      <p className="text-sm text-base-content/75">Your email address and account type cannot be changed here.</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", {
              validate: (value) => value.trim().length >= 2 || "Full name must be at least 2 characters",
            })}
          />
        </FormField>

        <FormField
          label="Phone"
          htmlFor="phone"
          error={errors.phone?.message}
          hint="The operator calls this number about your delivery"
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
                return !phone || /^01[3-9]\d{8}$/.test(phone) || "Enter a valid 11-digit phone number (01XXXXXXXXX)";
              },
            })}
          />
        </FormField>

        <FormField label="District" htmlFor="district" error={errors.district?.message}>
          <select
            id="district"
            className={`select w-full ${errors.district ? "select-error" : ""}`}
            aria-invalid={Boolean(errors.district)}
            {...register("district")}
          >
            <option value="">Not chosen</option>
            {DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </FormField>

        {isOperator && (
          <FormField label="Farm / group name" htmlFor="farmName" error={errors.farmName?.message}>
            <input
              id="farmName"
              type="text"
              className={`input w-full ${errors.farmName ? "input-error" : ""}`}
              aria-invalid={Boolean(errors.farmName)}
              aria-describedby={errors.farmName ? "farmName-error" : undefined}
              {...register("farmName", {
                validate: (value) => {
                  const farmName = value.trim();

                  if (farmName.length < 2) return "Farm or group name must be at least 2 characters";
                  if (farmName.length > 100) return "Farm or group name can be at most 100 characters";
                  return true;
                },
              })}
            />
          </FormField>
        )}
      </div>

      <FormField
        label="Address"
        htmlFor="address"
        error={errors.address?.message}
        hint="House, road and area. At most 200 characters."
      >
        <textarea
          id="address"
          rows={2}
          autoComplete="street-address"
          className={`textarea w-full ${errors.address ? "textarea-error" : ""}`}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? "address-error" : undefined}
          {...register("address", {
            validate: (value) => value.trim().length <= 200 || "Address can be at most 200 characters",
          })}
        />
      </FormField>

      <FormField
        label="Photo link"
        htmlFor="image"
        error={errors.image?.message}
        hint="Optional. The web address of your photo, starting with https://"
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
              return !image || /^https?:\/\/\S+$/.test(image) || "Enter a full photo link, starting with https://";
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
        Save profile
      </button>
    </form>
  );
};

// Loads the saved profile from GET /api/users/me and shows the form
const ProfileForm = () => {
  const { data: user, error, isLoading, retry, refresh } = useApiData<User>("/users/me");

  if (isLoading) {
    return <div className="skeleton h-96 w-full" role="status" aria-label="Loading your profile" />;
  }

  if (error || !user) {
    return (
      <ErrorState
        title="We could not load your profile"
        message={error?.message ?? "Something went wrong. Please try again."}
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

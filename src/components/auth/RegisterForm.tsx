"use client";

import { ShoppingBasket, Sprout } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { clearAccessToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/districts";
import { getDashboardPath } from "@/lib/routes";
import FormField from "./FormField";
import GoogleButton from "./GoogleButton";

type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  phone: string;
  district: string;
  role: "user" | "operator";
  farmName: string;
};

const accountTypes = [
  { value: "user", title: "Buyer", note: "I want to pre-order harvests", icon: ShoppingBasket },
  { value: "operator", title: "Farmer / Operator", note: "I want to sell my harvest", icon: Sprout },
] as const;

const RegisterForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ defaultValues: { role: "user", district: "" } });

  const role = useWatch({ control, name: "role" });
  const isOperator = role === "operator";

  const onSubmit = async (values: RegisterFormValues) => {
    // The server checks all of this again and decides the final role and verification status
    const { error } = await authClient.signUp.email({
      ...values,
      farmName: isOperator ? values.farmName : "",
    });

    if (error) {
      toast.error(
        error.status === 429
          ? "Too many attempts. Please wait a few seconds and try again."
          : error.message || "Registration failed. Please try again.",
      );
      return;
    }

    clearAccessToken();
    toast.success(
      isOperator ? "Account created. An admin will verify your farm soon." : "Account created. Welcome to KrishiHaat!",
    );
    router.replace(getDashboardPath(values.role));
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">Account type</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {accountTypes.map(({ value, title, note, icon: Icon }) => (
              <label
                key={value}
                className={`flex cursor-pointer items-start gap-3 rounded-box border p-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-primary ${
                  role === value ? "border-primary bg-primary/10" : "border-base-300 hover:border-primary/50"
                }`}
              >
                <input type="radio" value={value} className="sr-only" {...register("role")} />
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="block text-xs text-base-content/70">{note}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <FormField label="Full name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.name)}
            {...register("name", {
              required: "Full name is required",
              validate: (value) => value.trim().length >= 2 || "Full name must be at least 2 characters",
            })}
          />
        </FormField>

        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`input w-full ${errors.email ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.email)}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
            })}
          />
        </FormField>

        <FormField
          label="Password"
          htmlFor="password"
          error={errors.password?.message}
          hint="At least 6 characters with one uppercase and one lowercase letter"
        >
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            className={`input w-full ${errors.password ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.password)}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
              validate: {
                uppercase: (value) => /[A-Z]/.test(value) || "Password must contain at least one uppercase letter",
                lowercase: (value) => /[a-z]/.test(value) || "Password must contain at least one lowercase letter",
              },
            })}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Phone" htmlFor="phone" error={errors.phone?.message}>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              className={`input w-full ${errors.phone ? "input-error" : ""}`}
              aria-invalid={Boolean(errors.phone)}
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: /^01[3-9]\d{8}$/, message: "Enter a valid 11-digit phone number (01XXXXXXXXX)" },
              })}
            />
          </FormField>

          <FormField label="District" htmlFor="district" error={errors.district?.message}>
            <select
              id="district"
              className={`select w-full ${errors.district ? "select-error" : ""}`}
              aria-invalid={Boolean(errors.district)}
              {...register("district", { required: "Select your district" })}
            >
              <option value="" disabled>
                Select district
              </option>
              {DISTRICTS.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {isOperator && (
          <FormField
            label="Farm / group name"
            htmlFor="farmName"
            error={errors.farmName?.message}
            hint="Buyers will see this name on your harvest batches"
          >
            <input
              id="farmName"
              type="text"
              placeholder="e.g. Bagha Mango Growers"
              className={`input w-full ${errors.farmName ? "input-error" : ""}`}
              aria-invalid={Boolean(errors.farmName)}
              {...register("farmName", {
                validate: (value) => value.trim().length >= 2 || "Farm / group name is required for operators",
              })}
            />
          </FormField>
        )}

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <div className="divider text-sm text-base-content/70">or</div>

      <GoogleButton callbackURL="/dashboard" />
      <p className="mt-2 text-center text-xs text-base-content/70">Google sign-up creates a buyer account.</p>

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="link link-primary font-semibold">
          Log in
        </Link>
      </p>
    </div>
  );
};

export default RegisterForm;

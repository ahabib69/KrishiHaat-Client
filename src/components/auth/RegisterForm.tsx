"use client";

import { ShoppingBasket, Sprout } from "lucide-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/districts";
import { saveFlashMessage } from "@/lib/flash";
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

const RegisterForm = () => {
  const { t } = useLanguage();

  const accountTypes = [
    { value: "user", title: t.auth.buyerTitle, note: t.auth.buyerNote, icon: ShoppingBasket },
    { value: "operator", title: t.auth.operatorTitle, note: t.auth.operatorNote, icon: Sprout },
  ] as const;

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
          ? t.auth.tooManyAttempts
          : error.message || t.auth.registerFailed,
      );
      return;
    }

    saveFlashMessage(isOperator ? t.auth.operatorCreated : t.auth.buyerCreated);
    // A full page load, for the same reason as after a login
    window.location.replace(getDashboardPath(values.role));
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">{t.auth.accountType}</legend>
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

        <FormField label={t.auth.fullName} htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder={t.auth.fullNamePlaceholder}
            className={`input w-full ${errors.name ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.name)}
            {...register("name", {
              required: t.auth.fullNameRequired,
              validate: (value) => value.trim().length >= 2 || t.auth.fullNameShort,
            })}
          />
        </FormField>

        <FormField label={t.auth.email} htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`input w-full ${errors.email ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.email)}
            {...register("email", {
              required: t.auth.emailRequired,
              pattern: { value: /^\S+@\S+\.\S+$/, message: t.auth.emailInvalid },
            })}
          />
        </FormField>

        <FormField
          label={t.auth.password}
          htmlFor="password"
          error={errors.password?.message}
          hint={t.auth.passwordHint}
        >
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder={t.auth.newPasswordPlaceholder}
            className={`input w-full ${errors.password ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.password)}
            {...register("password", {
              required: t.auth.passwordRequired,
              minLength: { value: 6, message: t.auth.passwordShort },
              validate: {
                uppercase: (value) => /[A-Z]/.test(value) || t.auth.passwordUppercase,
                lowercase: (value) => /[a-z]/.test(value) || t.auth.passwordLowercase,
              },
            })}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t.auth.phone} htmlFor="phone" error={errors.phone?.message}>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              className={`input w-full ${errors.phone ? "input-error" : ""}`}
              aria-invalid={Boolean(errors.phone)}
              {...register("phone", {
                required: t.auth.phoneRequired,
                pattern: { value: /^01[3-9]\d{8}$/, message: t.auth.phoneInvalid },
              })}
            />
          </FormField>

          <FormField label={t.auth.district} htmlFor="district" error={errors.district?.message}>
            <select
              id="district"
              className={`select w-full ${errors.district ? "select-error" : ""}`}
              aria-invalid={Boolean(errors.district)}
              {...register("district", { required: t.auth.districtRequired })}
            >
              <option value="" disabled>
                {t.auth.selectDistrict}
              </option>
              {DISTRICTS.map((district) => (
                <option key={district} value={district}>
                  {t.common.districts[district] ?? district}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {isOperator && (
          <FormField
            label={t.auth.farmName}
            htmlFor="farmName"
            error={errors.farmName?.message}
            hint={t.auth.farmNameHint}
          >
            <input
              id="farmName"
              type="text"
              placeholder={t.auth.farmNamePlaceholder}
              className={`input w-full ${errors.farmName ? "input-error" : ""}`}
              aria-invalid={Boolean(errors.farmName)}
              {...register("farmName", {
                validate: (value) => value.trim().length >= 2 || t.auth.farmNameRequired,
              })}
            />
          </FormField>
        )}

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
          {isSubmitting ? t.auth.creatingAccount : t.auth.createAccount}
        </button>
      </form>

      <div className="divider text-sm text-base-content/70">{t.auth.or}</div>

      <GoogleButton callbackURL="/dashboard" />
      <p className="mt-2 text-center text-xs text-base-content/70">{t.auth.googleNote}</p>

      <p className="mt-6 text-center text-sm">
        {t.auth.haveAccount}{" "}
        <Link href="/login" className="link link-primary font-semibold">
          {t.auth.login}
        </Link>
      </p>
    </div>
  );
};

export default RegisterForm;

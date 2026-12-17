"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";
import { saveFlashMessage } from "@/lib/flash";
import { getSafeRedirect } from "@/lib/routes";
import FormField from "./FormField";
import GoogleButton from "./GoogleButton";

type LoginFormValues = {
  email: string;
  password: string;
};

const LoginForm = () => {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  // Set by proxy.ts when a visitor opened a private page without being logged in
  const redirect = getSafeRedirect(searchParams.get("redirect"));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>();

  const onSubmit = async (values: LoginFormValues) => {
    const { data, error } = await authClient.signIn.email(values);

    if (error) {
      if (error.status === 401) {
        toast.error(t.auth.invalidLogin);
      } else if (error.status === 429) {
        toast.error(t.auth.tooManyAttempts);
      } else {
        toast.error(error.message || t.auth.loginFailed);
      }
      return;
    }

    saveFlashMessage(t.auth.welcomeBack(data.user.name));
    // A full page load instead of router.replace(): as a guest the Next.js router may have learned
    // that a private page leads to the login page, and it would bring the user back here.
    // The sign-in response has no role, so /dashboard sends the user to the dashboard of their role.
    window.location.replace(redirect ?? "/dashboard");
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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

        <FormField label={t.auth.password} htmlFor="password" error={errors.password?.message}>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder={t.auth.passwordPlaceholder}
            className={`input w-full ${errors.password ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.password)}
            {...register("password", { required: t.auth.passwordRequired })}
          />
        </FormField>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
          {isSubmitting ? t.auth.loggingIn : t.auth.login}
        </button>
      </form>

      <div className="divider text-sm text-base-content/70">{t.auth.or}</div>

      <GoogleButton callbackURL={redirect ?? "/dashboard"} />

      <p className="mt-6 text-center text-sm">
        {t.auth.newHere}{" "}
        <Link href="/register" className="link link-primary font-semibold">
          {t.auth.createAnAccount}
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;

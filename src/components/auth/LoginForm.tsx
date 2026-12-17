"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
        toast.error("Invalid email or password");
      } else if (error.status === 429) {
        toast.error("Too many attempts. Please wait a few seconds and try again.");
      } else {
        toast.error(error.message || "Login failed. Please try again.");
      }
      return;
    }

    saveFlashMessage(`Welcome back, ${data.user.name}`);
    // A full page load instead of router.replace(): as a guest the Next.js router may have learned
    // that a private page leads to the login page, and it would bring the user back here.
    // The sign-in response has no role, so /dashboard sends the user to the dashboard of their role.
    window.location.replace(redirect ?? "/dashboard");
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            className={`input w-full ${errors.password ? "input-error" : ""}`}
            aria-invalid={Boolean(errors.password)}
            {...register("password", { required: "Password is required" })}
          />
        </FormField>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      <div className="divider text-sm text-base-content/70">or</div>

      <GoogleButton callbackURL={redirect ?? "/dashboard"} />

      <p className="mt-6 text-center text-sm">
        New to KrishiHaat?{" "}
        <Link href="/register" className="link link-primary font-semibold">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;

import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-base-content/75">Log in to manage your harvest pre-orders.</p>
      <div className="mt-8">
        {/* LoginForm reads ?redirect= from the URL, which needs a Suspense boundary */}
        <Suspense fallback={<div className="skeleton h-80 w-full" />}>
          <LoginForm />
        </Suspense>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import AuthHeading from "@/components/auth/AuthHeading";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <>
      <AuthHeading page="login" />
      <div className="mt-8">
        {/* LoginForm reads ?redirect= from the URL, which needs a Suspense boundary */}
        <Suspense fallback={<div className="skeleton h-80 w-full" />}>
          <LoginForm />
        </Suspense>
      </div>
    </>
  );
}

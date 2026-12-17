import type { Metadata } from "next";
import AuthHeading from "@/components/auth/AuthHeading";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account",
};

export default function RegisterPage() {
  return (
    <>
      <AuthHeading page="register" />
      <div className="mt-8">
        <RegisterForm />
      </div>
    </>
  );
}

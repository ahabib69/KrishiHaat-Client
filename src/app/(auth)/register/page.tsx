import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account",
};

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <p className="mt-2 text-base-content/75">Join as a buyer, or sell your harvest as a farmer / operator.</p>
      <div className="mt-8">
        <RegisterForm />
      </div>
    </>
  );
}

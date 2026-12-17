"use client";

import { useLanguage } from "@/hooks/useLanguage";

// The heading above the login form and the register form
const AuthHeading = ({ page }: { page: "login" | "register" }) => {
  const { t } = useLanguage();
  const heading = t.auth.headings[page];

  return (
    <>
      <h1 className="text-3xl font-semibold">{heading.title}</h1>
      <p className="mt-2 text-base-content/75">{heading.text}</p>
    </>
  );
};

export default AuthHeading;

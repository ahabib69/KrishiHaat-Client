"use client";

import { BadgeCheck, Clock } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { authClient } from "@/lib/auth-client";

// Tells an operator whether the admin has verified their account yet
const VerificationNotice = () => {
  const { data: session } = authClient.useSession();
  const { t } = useLanguage();

  if (!session) {
    return null;
  }

  if (!session.user.isVerified) {
    return (
      <div role="status" className="alert alert-warning">
        <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{t.dashboard.verification.waiting}</span>
      </div>
    );
  }

  return (
    <div role="status" className="alert alert-success">
      <BadgeCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{t.dashboard.verification.verified}</span>
    </div>
  );
};

export default VerificationNotice;
